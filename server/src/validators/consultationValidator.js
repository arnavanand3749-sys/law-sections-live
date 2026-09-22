import { body } from 'express-validator';

export const createConsultation = [
  body('lawyerId').isUUID().withMessage('Lawyer ID must be a valid UUID'),
  body('consultationType').notEmpty().withMessage('Consultation type is required'),
  body('description').notEmpty().isLength({ max: 2000 }).withMessage('Description is required (max 2000 chars)'),
  body('scheduledAt').optional().isISO8601().withMessage('Scheduled date must be valid ISO8601'),
  body('userPhone').optional().isString(),
  body('userEmail').optional().isEmail()
];
