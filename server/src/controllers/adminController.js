import { asyncHandler } from '../utils/helpers.js';
import * as adminService from '../services/adminService.js';

export const getDashboard = asyncHandler(async (req, res) => {
  const data = await adminService.getDashboardStats();
  res.status(200).json({ success: true, data });
});

export const listAllLawyers = asyncHandler(async (req, res) => {
  const { page, limit, status, search, city, specialization } = req.query;
  const data = await adminService.getAllLawyers({ page, limit, status, search, city, specialization });
  res.status(200).json({ success: true, data });
});

export const getLawyerDetail = asyncHandler(async (req, res) => {
  const data = await adminService.getLawyerDetail(req.params.id);
  res.status(200).json({ success: true, data });
});

export const verifyLawyer = asyncHandler(async (req, res) => {
  const data = await adminService.verifyLawyer(req.params.id, req.user.id, req.body);
  res.status(200).json({ success: true, data, message: 'Lawyer verified' });
});

export const approveLawyer = asyncHandler(async (req, res) => {
  const data = await adminService.approveLawyer(req.params.id, req.user.id);
  res.status(200).json({ success: true, data, message: 'Lawyer approved' });
});

export const rejectLawyer = asyncHandler(async (req, res) => {
  const data = await adminService.rejectLawyer(req.params.id, req.user.id, req.body.reason);
  res.status(200).json({ success: true, data, message: 'Lawyer rejected' });
});

export const suspendLawyer = asyncHandler(async (req, res) => {
  const data = await adminService.suspendLawyer(req.params.id, req.user.id, req.body.reason);
  res.status(200).json({ success: true, data, message: 'Lawyer suspended' });
});

export const createLawyer = asyncHandler(async (req, res) => {
  const data = await adminService.createLawyerForExistingUser(req.user.id, req.body);
  res.status(201).json({ success: true, data, message: 'Lawyer profile created and queued for review' });
});

export const archiveLawyer = asyncHandler(async (req, res) => {
  const data = await adminService.archiveLawyer(req.params.id, req.user.id, req.body.reason);
  res.status(200).json({ success: true, data, message: 'Lawyer removed from the public directory' });
});

export const getDocumentUrl = asyncHandler(async (req, res) => {
  const url = await adminService.getDocumentSignedUrl(req.params.id, req.params.docId);
  res.status(200).json({ success: true, data: { url } });
});

export const getAnalytics = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: { analytics: {} } });
});
