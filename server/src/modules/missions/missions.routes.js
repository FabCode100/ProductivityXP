const express = require('express');
const router = express.Router();
const missionsController = require('./missions.controller');
const auth = require('../../middleware/auth');

router.use(auth);
router.get('/', missionsController.list);

module.exports = router;
