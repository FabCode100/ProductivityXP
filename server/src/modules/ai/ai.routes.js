const express = require('express');
const router = express.Router();
const aiController = require('./ai.controller');
const auth = require('../../middleware/auth');
const validate = require('../../middleware/validate');
const { z } = require('zod');

const generateSchema = z.object({
    objective: z.string().min(5).max(1000),
});

router.use(auth);
router.post('/generate-missions', validate(generateSchema), aiController.generate);

module.exports = router;
