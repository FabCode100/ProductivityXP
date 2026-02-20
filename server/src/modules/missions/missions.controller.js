const missionsService = require('./missions.service');

async function list(req, res, next) {
    try {
        const missions = await missionsService.listByUser(req.user.id);
        res.json({ missions });
    } catch (err) { next(err); }
}

module.exports = { list };
