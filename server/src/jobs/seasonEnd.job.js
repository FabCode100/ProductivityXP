const cron = require('node-cron');
const db = require('../config/db');

/**
 * Runs daily at 01:00 UTC.
 * Checks whether the active season has ended.
 * If yes: finalizes it and activates the next one (if any).
 */
cron.schedule('0 1 * * *', async () => {
    console.log('[CRON] seasonEnd — checking season status');
    try {
        // Is there an active season that has ended?
        const { rows } = await db.query(
            `SELECT id FROM seasons WHERE is_active = true AND ends_at <= now() LIMIT 1`
        );
        if (rows.length === 0) return;

        const endedSeasonId = rows[0].id;
        console.log(`[CRON] seasonEnd — season ${endedSeasonId} ended`);

        // Deactivate ended season + reset season_xp on users
        await db.query('UPDATE seasons SET is_active = false WHERE id = $1', [endedSeasonId]);
        await db.query('UPDATE users SET season_xp = 0, updated_at = now()');

        // Activate the next season if one exists
        const { rows: next } = await db.query(
            `SELECT id FROM seasons
       WHERE is_active = false AND starts_at >= now()
       ORDER BY starts_at ASC LIMIT 1`
        );
        if (next.length > 0) {
            await db.query('UPDATE seasons SET is_active = true WHERE id = $1', [next[0].id]);
            console.log(`[CRON] seasonEnd — activated season ${next[0].id}`);
        }
    } catch (err) {
        console.error('[CRON] seasonEnd error:', err);
    }
}, { timezone: 'UTC' });

console.log('[CRON] seasonEnd scheduled — daily 01:00 UTC');
