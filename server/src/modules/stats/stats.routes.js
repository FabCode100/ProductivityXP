const { Router } = require('express');
const controller = require('./stats.controller');
const auth = require('../../middleware/auth');

const router = Router();

router.use(auth);
router.get('/weekly', controller.weekly);
router.get('/summary', controller.summary);

module.exports = router;
