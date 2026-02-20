const seasonsService = require('./seasons.service');

async function list(_req, res, next) {
    try {
        const seasons = await seasonsService.list();
        res.json({ seasons });
    } catch (err) { next(err); }
}

async function active(_req, res, next) {
    try {
        const season = await seasonsService.getActive();
        if (!season) return res.status(404).json({ error: 'No active season' });
        res.json({ season });
    } catch (err) { next(err); }
}

module.exports = { list, active };
