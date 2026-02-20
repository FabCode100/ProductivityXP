const { Router } = require('express');
const controller = require('./tasks.controller');
const auth = require('../../middleware/auth');
const validate = require('../../middleware/validate');
const { z } = require('zod');

const taskSchema = z.object({
    title: z.string().min(1).max(255),
    description: z.string().optional(),
    category: z.enum(['work', 'study', 'health', 'personal', 'other']).default('other'),
    priority: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
    due_at: z.string().datetime({ offset: true }).optional(),
});

const router = Router();

router.use(auth); // all task routes require auth

router.get('/', controller.list);
router.post('/', validate(taskSchema), controller.create);
router.patch('/:id', controller.update);
router.post('/:id/complete', controller.complete);
router.delete('/:id', controller.remove);

module.exports = router;
