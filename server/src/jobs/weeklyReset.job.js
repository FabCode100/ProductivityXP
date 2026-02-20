const cron = require('node-cron');
const db = require('../config/db');
const { getWeekStart } = require('../modules/stats/stats.service');

/**
 * Runs every Monday at 00:00 UTC.
 * - Finds users who had no activity in the last 7 days and resets their streak.
 * - Could be extended to snapshot the week's stats as "finalized".
 */
cron.schedule('0 0 * * 1', async () => {
    console.log('[CRON] weeklyReset — starting');
    try {
        // Reset streaks for inactive users
        const result = await db.query(
            `UPDATE users
       SET current_streak = 0, updated_at = now()
       WHERE last_activity_at < now() - interval '7 days'
         AND current_streak > 0
       RETURNING id`
        );
        console.log(`[CRON] weeklyReset — reset streaks for ${result.rowCount} users`);
    } catch (err) {
        console.error('[CRON] weeklyReset error:', err);
    }
}, { timezone: 'UTC' });

console.log('[CRON] weeklyReset scheduled — every Monday 00:00 UTC');
