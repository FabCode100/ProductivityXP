const db = require('../../config/db');
const { xpToNextTier } = require('../../utils/rankTier');

async function getLeaderboard(limit = 50) {
    const { rows } = await db.query(
        `SELECT r.position, r.season_xp, r.rank_tier,
            u.id AS user_id, u.username, u.avatar_url, u.current_level
     FROM rankings r
     JOIN users u ON r.user_id = u.id
     JOIN seasons s ON r.season_id = s.id AND s.is_active = true
     ORDER BY r.season_xp DESC
     LIMIT $1`,
        [limit]
    );
    return rows;
}

async function getUserRanking(userId) {
    const { rows } = await db.query(
        `SELECT r.*, u.username,
            (SELECT COUNT(*) + 1 FROM rankings r2
             JOIN seasons s2 ON r2.season_id = s2.id AND s2.is_active = true
             WHERE r2.season_xp > r.season_xp) AS position
     FROM rankings r
     JOIN seasons s ON r.season_id = s.id AND s.is_active = true
     JOIN users u ON r.user_id = u.id
     WHERE r.user_id = $1`,
        [userId]
    );
    if (!rows[0]) return null;
    const row = rows[0];
    return { ...row, xp_to_next_tier: xpToNextTier(row.season_xp) };
}

module.exports = { getLeaderboard, getUserRanking };
