const { Router } = require('express');
const controller = require('./rankings.controller');
const auth = require('../../middleware/auth');

const router = Router();

router.use(auth);
router.get('/leaderboard', controller.leaderboard);
router.get('/me', controller.myRanking);

module.exports = router;
