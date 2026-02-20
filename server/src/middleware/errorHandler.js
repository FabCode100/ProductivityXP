/**
 * Global error-handling middleware.
 * Catches anything passed via next(err).
 */
function errorHandler(err, req, res, _next) {
    const status = err.status || err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    if (process.env.NODE_ENV !== 'production') {
        console.error(`[ERROR] ${req.method} ${req.path} →`, err);
    }

    res.status(status).json({ error: message });
}

module.exports = errorHandler;
