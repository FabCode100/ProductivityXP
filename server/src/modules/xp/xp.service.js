const db = require('../../config/db');
const { calcTaskXP, levelForXP } = require('../../utils/xpFormula');
const { tierForSeasonXP } = require('../../utils/rankTier');
const tasksService = require('../tasks/tasks.service');
const statsService = require('../stats/stats.service');

/**
 * Marks a task as complete, awards XP with combos, updates level & rank, updates weekly stats.
 * Returns { xp_gained, new_total_xp, leveled_up, new_level, new_tier, base_xp, combo_multiplier, is_flawless }
 */
async function completeTask(userId, taskId, isFlawless = false) {
    const task = await tasksService.findById(taskId);

    if (!task || task.user_id !== userId) {
        const err = new Error('Task not found'); err.status = 404; throw err;
    }
    if (task.status === 'completed') {
        const err = new Error('Task already completed'); err.status = 409; throw err;
    }

    const completedAt = new Date();
    const xpGained = calcTaskXP(task.priority, task.due_at, completedAt);

    // ------------------------------------------------------------------
    // Run everything in a transaction
    // ------------------------------------------------------------------
    const client = await db.connect();
    try {
        await client.query('BEGIN');

        // 1. Calculate Daily Combo Multiplier *BEFORE* marking this one done
        const { rows: comboRows } = await client.query(
            `SELECT COUNT(*) as completed_today 
             FROM tasks 
             WHERE user_id = $1 AND status = 'completed' AND completed_at::date = CURRENT_DATE::date`,
            [userId]
        );
        const dailyStreak = parseInt(comboRows[0].completed_today || 0, 10);
        const dailyMultiplier = Math.min(1.0 + (dailyStreak * 0.1), 2.0); // Caps at 2.0x (10 kills)

        const finalMultiplier = isFlawless ? dailyMultiplier + 0.5 : dailyMultiplier;
        const finalXpGained = Math.round(xpGained * finalMultiplier);

        // 2. Mark task done
        await client.query(
            `UPDATE tasks SET status = 'completed', completed_at = $1, xp_reward = $2, updated_at = now()
       WHERE id = $3`,
            [completedAt, finalXpGained, taskId]
        );

        // 1.5. Respawning logic (Creates identical task in the future)
        let respawnDays = 0;
        if (task.difficulty === 'FACIL') respawnDays = 1;
        else if (task.difficulty === 'MEDIO') respawnDays = 2;
        else if (task.difficulty === 'DIFICIL') respawnDays = 3;
        else if (task.difficulty === 'MUITO_DIFICIL') respawnDays = 7;

        if (respawnDays > 0) {
            const { v4: uuidv4 } = require('uuid');

            await client.query(
                `INSERT INTO tasks (id, user_id, mission_id, title, description, category, difficulty, priority, due_at, xp_reward, created_at, status)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, now() + interval '${respawnDays} days', 'pending')`,
                [
                    uuidv4(),
                    userId,
                    task.mission_id || null,
                    task.title,
                    task.description || null,
                    task.category,
                    task.difficulty,
                    task.priority || 'medium',
                    null,
                    task.xp_reward
                ]
            );
        }

        // 2. Award XP + get active season
        const { rows: seasonRows } = await client.query(
            'SELECT id FROM seasons WHERE is_active = true LIMIT 1'
        );
        const seasonId = seasonRows[0]?.id || null;

        await client.query(
            `INSERT INTO xp_logs (user_id, task_id, season_id, source, amount, note)
       VALUES ($1, $2, $3, 'task_completed', $4, $5)`,
            [userId, taskId, seasonId, finalXpGained, `Completed: ${task.title} (x${finalMultiplier.toFixed(1)})`]
        );

        // 3. Update user totals
        const { rows: userRows } = await client.query(
            `UPDATE users
       SET total_xp = total_xp + $1,
           season_xp = season_xp + $1,
           last_activity_at = now(),
           updated_at = now()
       WHERE id = $2
       RETURNING total_xp, season_xp, current_level`,
            [finalXpGained, userId]
        );
        const user = userRows[0];

        // 4. Level-up detection
        const newLevel = levelForXP(user.total_xp);
        let leveledUp = false;
        if (newLevel !== user.current_level) {
            await client.query('UPDATE users SET current_level = $1 WHERE id = $2', [newLevel, userId]);
            leveledUp = true;
        }

        // 5. Update rankings
        const newTier = tierForSeasonXP(user.season_xp);
        if (seasonId) {
            await client.query(
                `INSERT INTO rankings (user_id, season_id, season_xp, rank_tier)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id, season_id) DO UPDATE
           SET season_xp = $3, rank_tier = $4, updated_at = now()`,
                [userId, seasonId, user.season_xp, newTier]
            );
        }

        await client.query('COMMIT');

        // 6. Update weekly stats (outside transaction — non-critical)
        await statsService.incrementWeekly(userId, seasonId, finalXpGained, task.category);

        return {
            xp_gained: finalXpGained,
            base_xp: xpGained,
            combo_multiplier: finalMultiplier,
            is_flawless: isFlawless,
            new_total_xp: user.total_xp,
            leveled_up: leveledUp,
            new_level: newLevel,
            new_tier: newTier,
        };
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}

async function getHistory(userId, page = 1, limit = 20) {
    const offset = (page - 1) * limit;
    const { rows } = await db.query(
        `SELECT xl.*, t.title AS task_title
     FROM xp_logs xl
     LEFT JOIN tasks t ON xl.task_id = t.id
     WHERE xl.user_id = $1
     ORDER BY xl.earned_at DESC
     LIMIT $2 OFFSET $3`,
        [userId, limit, offset]
    );
    return { logs: rows, page, limit };
}

module.exports = { completeTask, getHistory };
