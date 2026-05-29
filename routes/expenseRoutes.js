import express from 'express';
const router = express.Router();
import * as controller from '../controllers/expenseController.js';
import { body, validationResult } from 'express-validator';
import auth from '../middleware/auth.js';

const validate = (req, res, next) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
	next();
};

router.use(auth);

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post(
	'/',
	[
		body('description').isString().notEmpty(),
		body('amount').isNumeric(),
		body('category').optional().isString(),
		body('date').isISO8601()
	],
	validate,
	controller.create
);
router.put(
	'/:id',
	[
		body('description').optional().isString(),
		body('amount').optional().isNumeric(),
		body('category').optional().isString(),
		body('date').optional().isISO8601()
	],
	validate,
	controller.update
);
router.delete('/:id', controller.remove);

export default router;
