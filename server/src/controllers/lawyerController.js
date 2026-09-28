import { asyncHandler } from '../utils/helpers.js';
import * as lawyerService from '../services/lawyerService.js';

export const listLawyers = asyncHandler(async (req, res) => {
  const result = await lawyerService.getVerifiedLawyers(req.query);
  res.status(200).json({
    success: true,
    data: result
  });
});

export const getLawyer = asyncHandler(async (req, res) => {
  const lawyer = await lawyerService.getLawyerById(req.params.id);
  res.status(200).json({
    success: true,
    data: lawyer
  });
});

export const registerLawyer = asyncHandler(async (req, res) => {
  const lawyer = await lawyerService.registerLawyer(req.user.id, req.body, req.files);
  res.status(201).json({
    success: true,
    message: 'Lawyer application submitted successfully',
    data: { lawyer }
  });
});

export const updateLawyer = asyncHandler(async (req, res) => {
  const lawyer = await lawyerService.updateLawyer(req.params.id, req.user.id, req.body);
  res.status(200).json({
    success: true,
    message: 'Lawyer profile updated successfully',
    data: { lawyer }
  });
});

export const uploadDocuments = asyncHandler(async (req, res) => {
  const docs = await lawyerService.uploadDocuments(req.params.id, req.user.id, req.files);
  res.status(200).json({
    success: true,
    message: 'Documents uploaded successfully',
    data: { documents: docs }
  });
});
