/**
 * Returns an Express middleware that validates req.body against a Zod schema.
 * On failure it responds 400 with structured validation errors.
 *
 * Usage:
 *   router.post('/tasks', validate(createTaskSchema), tasksController.create);
 */
function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                error: 'Validation failed',
                details: result.error.flatten().fieldErrors,
            });
        }
        req.body = result.data; // replace with coerced/stripped values
        next();
    };
}

module.exports = validate;
