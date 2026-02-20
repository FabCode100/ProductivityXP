const express = require('express');
const cors = require('cors');

const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./modules/auth/auth.routes');
const userRoutes = require('./modules/users/users.routes');
const taskRoutes = require('./modules/tasks/tasks.routes');
const xpRoutes = require('./modules/xp/xp.routes');
const rankingRoutes = require('./modules/rankings/rankings.routes');
const statsRoutes = require('./modules/stats/stats.routes');
const seasonRoutes = require('./modules/seasons/seasons.routes');
const missionsRoutes = require('./modules/missions/missions.routes');

// Start background cron jobs
require('./jobs/weeklyReset.job');
require('./jobs/seasonEnd.job');

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
const corsOptions = {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/tasks', taskRoutes);
app.use('/xp', xpRoutes);
app.use('/rankings', rankingRoutes);
app.use('/stats', statsRoutes);
app.use('/seasons', seasonRoutes);
app.use('/missions', missionsRoutes);
app.use('/ai', require('./modules/ai/ai.routes'));

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// ── Global error handler (must be last) ───────────────────────────────────────
app.use(errorHandler);

module.exports = app;
