const statsService = require('./stats.service');

async function weekly(req, res, next) {
    try {
        const { weeks = 4 } = req.query;
        const stats = await statsService.getWeekly(req.user.id, Number(weeks));
        res.json({ stats });
    } catch (err) { next(err); }
}

async function summary(req, res, next) {
    try {
        const data = await statsService.getSummary(req.user.id);
        res.json({ summary: data });
    } catch (err) { next(err); }
}

module.exports = { weekly, summary };
