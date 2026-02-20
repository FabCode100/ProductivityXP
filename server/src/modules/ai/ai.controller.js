const aiService = require('./ai.service');

async function generate(req, res, next) {
    try {
        const { objective } = req.body;
        const missions = await aiService.generateMissions(req.user.id, objective);
        res.status(201).json({ missions });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    generate,
};
