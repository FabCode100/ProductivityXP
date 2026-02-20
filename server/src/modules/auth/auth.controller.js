const authService = require('./auth.service');

async function register(req, res, next) {
    try {
        const result = await authService.register(req.body);
        res.status(201).json(result);
    } catch (err) {
        next(err);
    }
}

async function login(req, res, next) {
    try {
        const result = await authService.login(req.body);
        res.json(result);
    } catch (err) {
        next(err);
    }
}

async function refresh(req, res, next) {
    try {
        const { refreshToken } = req.body;
        const result = await authService.refresh(refreshToken);
        res.json(result);
    } catch (err) {
        next(err);
    }
}

module.exports = { register, login, refresh };
