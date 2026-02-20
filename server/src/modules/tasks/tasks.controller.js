const tasksService = require('./tasks.service');
const xpService = require('../xp/xp.service');

async function list(req, res, next) {
    try {
        const { status, category } = req.query;
        const tasks = await tasksService.listByUser(req.user.id, { status, category });
        res.json({ tasks });
    } catch (err) { next(err); }
}

async function create(req, res, next) {
    try {
        const task = await tasksService.create(req.user.id, req.body);
        res.status(201).json({ task });
    } catch (err) { next(err); }
}

async function update(req, res, next) {
    try {
        const task = await tasksService.update(req.user.id, req.params.id, req.body);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.json({ task });
    } catch (err) { next(err); }
}

async function complete(req, res, next) {
    try {
        const { isFlawless } = req.body;
        const result = await xpService.completeTask(req.user.id, req.params.id, isFlawless);
        res.json(result);
    } catch (err) { next(err); }
}

async function remove(req, res, next) {
    try {
        await tasksService.remove(req.user.id, req.params.id);
        res.status(204).end();
    } catch (err) { next(err); }
}

module.exports = { list, create, update, complete, remove };
