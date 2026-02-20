const { Router } = require('express');
const controller = require('./users.controller');
const auth = require('../../middleware/auth');

const router = Router();

router.get('/me', auth, controller.getMe);

module.exports = router;
