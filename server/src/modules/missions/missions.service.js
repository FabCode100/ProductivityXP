const pool = require('../../config/db');

async function listByUser(userId) {
    // 1. Fetch active missions
    const missRes = await pool.query(
        `SELECT m.*, c.name as category 
         FROM missions m 
         LEFT JOIN categories c ON m.category_id = c.id
         WHERE m.user_id = $1 
         ORDER BY m.created_at DESC`,
        [userId]
    );

    const missions = missRes.rows;

    if (missions.length === 0) return [];

    // 2. Fetch tasks grouped by mission
    const missionIds = missions.map(m => m.id);
    const tasksRes = await pool.query(
        `SELECT * FROM tasks 
         WHERE user_id = $1 AND mission_id = ANY($2) AND created_at <= now()
         ORDER BY created_at ASC`,
        [userId, missionIds]
    );

    // 3. Assemble
    const tasksByMission = {};
    for (const t of tasksRes.rows) {
        if (!tasksByMission[t.mission_id]) tasksByMission[t.mission_id] = [];
        tasksByMission[t.mission_id].push(t);
    }

    return missions.map(m => ({
        ...m,
        tasks: tasksByMission[m.id] || []
    }));
}

module.exports = {
    listByUser,
};
