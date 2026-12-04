import express from 'express';
import multer from 'multer';
import * as lawyerController from '../controllers/lawyerController.js';
import * as reviewController from '../controllers/reviewController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { registerLawyer, updateLawyer } from '../validators/lawyerValidator.js';
import { createReview } from '../validators/reviewValidator.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
const requireRegistrationDocuments = (req, res, next) => {
  const files = req.files || {};
  const required = [
    ['enrollment certificate', files.enrollmentCertificate || files.enrollmentCert],
    ['government ID', files.idProof || files.govId],
    ['profile photo', files.photo || files.profilePhoto]
  ];
  const missing = required.filter(([, file]) => !file?.length).map(([label]) => label);
  if (missing.length) {
    return res.status(400).json({
      success: false,
      error: 'Please upload your enrollment certificate, government ID, and profile photo before submitting.'
    });
  }
  return next();
};

router.get('/', optionalAuth, lawyerController.listLawyers);
router.get('/:id', optionalAuth, lawyerController.getLawyer);

router.post('/register', authenticate, upload.fields([
  { name: 'profilePhoto', maxCount: 1 },
  { name: 'enrollmentCert', maxCount: 1 },
  { name: 'enrollmentCertificate', maxCount: 1 },
  { name: 'govId', maxCount: 1 },
  { name: 'idProof', maxCount: 1 },
  { name: 'photo', maxCount: 1 },
  { name: 'llbDegree', maxCount: 1 },
  { name: 'degree', maxCount: 1 }
]), requireRegistrationDocuments, validate(registerLawyer), lawyerController.registerLawyer);

router.patch('/:id', authenticate, validate(updateLawyer), lawyerController.updateLawyer);

router.post('/:id/documents', authenticate, upload.any(), lawyerController.uploadDocuments);

router.get('/:id/reviews', reviewController.getLawyerReviews);
router.post('/:id/reviews', authenticate, validate(createReview), reviewController.createReview);

export default router;
