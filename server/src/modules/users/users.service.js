const db = require('../../config/db');

async function findById(id) {
    const { rows } = await db.query(
        `SELECT id, username, email, avatar_url,
            total_xp, current_level, season_xp,
            current_streak, longest_streak, last_activity_at,
            created_at
     FROM users WHERE id = $1`,
        [id]
    );
    return rows[0] || null;
}

module.exports = { findById };
