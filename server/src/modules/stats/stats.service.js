const db = require('../../config/db');

/** Returns the Monday (ISO week start) for a given date as a YYYY-MM-DD string */
function getWeekStart(date = new Date()) {
    const d = new Date(date);
    const day = d.getUTCDay(); // 0=Sun, 1=Mon…
    const diff = (day === 0 ? -6 : 1 - day);
    d.setUTCDate(d.getUTCDate() + diff);
    return d.toISOString().slice(0, 10);
}

async function incrementWeekly(userId, seasonId, xpEarned, category) {
    const weekStart = getWeekStart();
    await db.query(
        `INSERT INTO weekly_stats
       (user_id, season_id, week_start, tasks_completed, xp_earned, top_category)
     VALUES ($1, $2, $3, 1, $4, $5)
     ON CONFLICT (user_id, week_start) DO UPDATE
       SET tasks_completed = weekly_stats.tasks_completed + 1,
           xp_earned       = weekly_stats.xp_earned + $4,
           top_category    = $5,
           updated_at      = now()`,
        [userId, seasonId, weekStart, xpEarned, category]
    );
}

async function getWeekly(userId, weeks = 4) {
    const { rows } = await db.query(
        `SELECT * FROM weekly_stats
     WHERE user_id = $1
     ORDER BY week_start DESC
     LIMIT $2`,
        [userId, weeks]
    );
    return rows;
}

async function getSummary(userId) {
    const { rows } = await db.query(
        `SELECT
       COUNT(*)              AS total_tasks_completed,
       SUM(xp_earned)        AS total_xp_earned,
       MAX(streak_days)      AS best_streak_week,
       MAX(tasks_completed)  AS best_week_tasks
     FROM weekly_stats
     WHERE user_id = $1`,
        [userId]
    );
    return rows[0];
}

module.exports = { incrementWeekly, getWeekly, getSummary, getWeekStart };
