import { body } from 'express-validator';

export const registerLawyer = [
  body('fullName').trim().isLength({ min: 2, max: 100 }).withMessage('Full name must be between 2 and 100 characters'),
  body('email').trim().normalizeEmail().isEmail().withMessage('Valid email is required'),
  body('phone').optional().isString(),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('enrollmentNumber').trim().notEmpty().withMessage('Enrollment number is required'),
  body('specialization').trim().notEmpty().withMessage('Specialization is required'),
  body('experienceYears').toInt().isInt({ min: 0, max: 70 }).withMessage('Experience years must be a whole number between 0 and 70'),
  body('consultationFee').optional({ values: 'falsy' }).toInt().isInt({ min: 0 }).withMessage('Consultation fee must be a whole number of ₹0 or more'),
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
