import { Router } from 'express';
import { body } from 'express-validator';
import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getAnalytics,
} from '../controllers/employeeController.js';
import { protect } from '../middleware/auth.js';
import { DEPARTMENTS, STATUSES } from '../models/Employee.js';

const router = Router();

const employeeValidators = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('A valid email is required'),
  body('department').isIn(DEPARTMENTS).withMessage('Invalid department'),
  body('designation').trim().notEmpty().withMessage('Designation is required'),
  body('status').optional().isIn(STATUSES).withMessage('Invalid status'),
  body('joiningDate').notEmpty().withMessage('Joining date is required').isISO8601()
    .withMessage('Joining date must be a valid date'),
];

router.use(protect);

router.get('/stats/analytics', getAnalytics);
router.route('/').get(getEmployees).post(employeeValidators, createEmployee);
router
  .route('/:id')
  .get(getEmployee)
  .put(employeeValidators, updateEmployee)
  .delete(deleteEmployee);

export default router;
