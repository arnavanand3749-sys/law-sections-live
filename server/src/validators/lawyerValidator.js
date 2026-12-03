import { body } from 'express-validator';

export const registerLawyer = [
  body('fullName').isString().isLength({ min: 2, max: 100 }).withMessage('Full name must be between 2 and 100 characters'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').optional().isString(),
  body('city').notEmpty().withMessage('City is required'),
  body('state').notEmpty().withMessage('State is required'),
  body('enrollmentNumber').notEmpty().withMessage('Enrollment number is required'),
  body('specialization').notEmpty().withMessage('Specialization is required'),
  body('experienceYears').isInt({ min: 0, max: 70 }).withMessage('Experience years must be between 0 and 70'),
  body('consultationFee').optional({ values: 'falsy' }).isInt({ min: 0 }).withMessage('Consultation fee must be >= 0'),
  body('bio').optional().isString().isLength({ max: 2000 }),
  body('education').optional().isString(),
  body('languages').optional().custom(v => Array.isArray(v) || typeof v === 'string'),
  body('practiceAreas').optional().custom(v => Array.isArray(v) || typeof v === 'string')
];

export const updateLawyer = [
  body('fullName').optional().isString().isLength({ min: 2, max: 100 }),
  body('email').optional().isEmail(),
  body('phone').optional().isString(),
  body('city').optional().notEmpty(),
  body('state').optional().notEmpty(),
  body('enrollmentNumber').optional().notEmpty(),
  body('specialization').optional().notEmpty(),
  body('experienceYears').optional().isInt({ min: 0, max: 70 }),
  body('consultationFee').optional().isInt({ min: 0 }),
  body('bio').optional().isString().isLength({ max: 2000 }),
  body('education').optional().isString(),
  body('languages').optional().isArray(),
  body('practiceAreas').optional().isArray()
];
