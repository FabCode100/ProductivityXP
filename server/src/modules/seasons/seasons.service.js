const db = require('../../config/db');

async function list() {
    const { rows } = await db.query('SELECT * FROM seasons ORDER BY starts_at DESC');
    return rows;
}

async function getActive() {
    const { rows } = await db.query('SELECT * FROM seasons WHERE is_active = true LIMIT 1');
    return rows[0] || null;
}

module.exports = { list, getActive };
