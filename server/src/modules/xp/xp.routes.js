const { Router } = require('express');
const controller = require('./xp.controller');
const auth = require('../../middleware/auth');

const router = Router();

router.use(auth);
router.get('/history', controller.history);

module.exports = router;
