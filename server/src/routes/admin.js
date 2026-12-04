import express from 'express';
import * as adminController from '../controllers/adminController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate, requireRole('ADMIN'));

router.get('/dashboard', adminController.getDashboard);
router.get('/lawyers', adminController.listAllLawyers);
router.post('/lawyers', adminController.createLawyer);
router.get('/lawyers/:id', adminController.getLawyerDetail);
router.patch('/lawyers/:id/verify', adminController.verifyLawyer);
router.patch('/lawyers/:id/approve', adminController.approveLawyer);
router.patch('/lawyers/:id/reject', adminController.rejectLawyer);
router.patch('/lawyers/:id/suspend', adminController.suspendLawyer);
router.patch('/lawyers/:id/archive', adminController.archiveLawyer);
router.get('/lawyers/:id/documents/:docId/url', adminController.getDocumentUrl);
router.get('/analytics', adminController.getAnalytics);

export default router;
