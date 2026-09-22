import express from 'express';
import * as consultationController from '../controllers/consultationController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createConsultation } from '../validators/consultationValidator.js';

const router = express.Router();

router.get('/', authenticate, consultationController.listConsultations);
router.post('/', authenticate, validate(createConsultation), consultationController.createConsultation);
router.patch('/:id', authenticate, consultationController.updateConsultation);

export default router;
