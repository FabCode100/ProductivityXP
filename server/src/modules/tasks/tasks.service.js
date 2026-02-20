const db = require('../../config/db');
const { calcTaskXP } = require('../../utils/xpFormula');
const { v4: uuidv4 } = require('uuid');

async function listByUser(userId, { status, category } = {}) {
    let query = 'SELECT * FROM tasks WHERE user_id = $1 AND created_at <= now()';
    const params = [userId];

    if (status) { query += ` AND status = $${params.push(status)}`; }
    if (category) { query += ` AND category = $${params.push(category)}`; }

    query += ' ORDER BY created_at DESC';
    const { rows } = await db.query(query, params);
    return rows;
}

async function create(userId, { title, description, category, priority, difficulty, due_at, xp_reward }) {
    const final_xp = xp_reward || calcTaskXP(priority, null, new Date());
    const id = uuidv4();

    const { rows } = await db.query(
        `INSERT INTO tasks (id, user_id, title, description, category, difficulty, priority, due_at, xp_reward)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
        [id, userId, title, description || null, category, difficulty || 'MEDIO', priority || 'medium', due_at || null, final_xp]
    );
    return rows[0];
}

async function update(userId, taskId, fields) {
    const allowed = ['title', 'description', 'category', 'priority', 'status', 'due_at'];
    const updates = Object.entries(fields).filter(([k]) => allowed.includes(k));
    if (updates.length === 0) return null;

    const set = updates.map(([k], i) => `${k} = $${i + 3}`).join(', ');
    const values = [userId, taskId, ...updates.map(([, v]) => v)];

    const { rows } = await db.query(
        `UPDATE tasks SET ${set}, updated_at = now()
     WHERE user_id = $1 AND id = $2 RETURNING *`,
        values
    );
    return rows[0] || null;
}

async function remove(userId, taskId) {
    await db.query('DELETE FROM tasks WHERE user_id = $1 AND id = $2', [userId, taskId]);
}

async function findById(taskId) {
    const { rows } = await db.query('SELECT * FROM tasks WHERE id = $1', [taskId]);
    return rows[0] || null;
}

module.exports = { listByUser, create, update, remove, findById };
