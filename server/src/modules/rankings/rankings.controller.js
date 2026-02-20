const rankingsService = require('./rankings.service');

async function leaderboard(req, res, next) {
    try {
        const { limit = 50 } = req.query;
        const board = await rankingsService.getLeaderboard(Number(limit));
        res.json({ leaderboard: board });
    } catch (err) { next(err); }
}

async function myRanking(req, res, next) {
    try {
        const ranking = await rankingsService.getUserRanking(req.user.id);
        if (!ranking) return res.status(404).json({ error: 'No ranking found for this season' });
        res.json({ ranking });
    } catch (err) { next(err); }
}

module.exports = { leaderboard, myRanking };
