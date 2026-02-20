const usersService = require('./users.service');

async function getMe(req, res, next) {
    try {
        const user = await usersService.findById(req.user.id);
        if (!user) { return res.status(404).json({ error: 'User not found' }); }
        res.json({ user });
    } catch (err) { next(err); }
}

module.exports = { getMe };
