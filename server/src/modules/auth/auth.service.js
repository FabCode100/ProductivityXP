const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const db = require('../../config/db');

function signAccessToken(payload) {
    return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
        expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    });
}

function signRefreshToken(payload) {
    return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    });
}

async function register({ username, email, password }) {
    const existing = await db.query(
        'SELECT id FROM users WHERE email = $1 OR username = $2',
        [email, username]
    );
    if (existing.rowCount > 0) {
        const err = new Error('Email or username already in use');
        err.status = 409;
        throw err;
    }

    const password_hash = await bcrypt.hash(password, 12);
    const id = uuidv4();

    const { rows } = await db.query(
        `INSERT INTO users (id, username, email, password_hash)
     VALUES ($1, $2, $3, $4)
     RETURNING id, username, email, total_xp, current_level, created_at`,
        [id, username, email, password_hash]
    );

    const user = rows[0];
    return {
        user,
        accessToken: signAccessToken({ id: user.id, username: user.username, email: user.email }),
        refreshToken: signRefreshToken({ id: user.id }),
    };
}

async function login({ email, password }) {
    const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        const err = new Error('Invalid email or password');
        err.status = 401;
        throw err;
    }

    const payload = { id: user.id, username: user.username, email: user.email };
    return {
        user: { id: user.id, username: user.username, email: user.email, total_xp: user.total_xp, current_level: user.current_level },
        accessToken: signAccessToken(payload),
        refreshToken: signRefreshToken({ id: user.id }),
    };
}

async function refresh(refreshToken) {
    if (!refreshToken) {
        const err = new Error('Refresh token required'); err.status = 400; throw err;
    }
    try {
        const { id } = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const { rows } = await db.query('SELECT id, username, email FROM users WHERE id = $1', [id]);
        if (!rows[0]) { const err = new Error('User not found'); err.status = 401; throw err; }
        const user = rows[0];
        return { accessToken: signAccessToken({ id: user.id, username: user.username, email: user.email }) };
    } catch {
        const err = new Error('Invalid refresh token'); err.status = 401; throw err;
    }
}

module.exports = { register, login, refresh };
