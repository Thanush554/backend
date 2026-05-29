import express from 'express';
const router = express.Router();
import * as controller from '../controllers/expenseController.js';
import { body, query, validationResult } from 'express-validator';
import auth from '../middleware/auth.js';

const validate = (req, res, next) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
	next();
};

router.use(auth);

router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1 }).toInt(),
    query('category').optional().isString(),
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
    query('search').optional().isString(),
    query('minAmount').optional().isFloat().toFloat(),
    query('maxAmount').optional().isFloat().toFloat(),
    query('groupBy').optional().isIn(['category', 'month'])
  ],
  validate,
  controller.list
);
router.get('/summary', controller.summary);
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
