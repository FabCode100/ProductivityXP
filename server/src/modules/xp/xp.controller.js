const xpService = require('./xp.service');

async function history(req, res, next) {
    try {
        const { page = 1, limit = 20 } = req.query;
        const logs = await xpService.getHistory(req.user.id, Number(page), Number(limit));
        res.json(logs);
    } catch (err) { next(err); }
}

module.exports = { history };
