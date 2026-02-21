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
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/xp', xpRoutes);
app.use('/api/rankings', rankingRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/seasons', seasonRoutes);
app.use('/api/missions', missionsRoutes);
app.use('/api/ai', require('./modules/ai/ai.routes'));

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// ── Global error handler (must be last) ───────────────────────────────────────
app.use(errorHandler);

module.exports = app;
