const { Router } = require('express');
const controller = require('./seasons.controller');
const auth = require('../../middleware/auth');

const router = Router();

router.use(auth);
router.get('/', controller.list);
router.get('/active', controller.active);

module.exports = router;
