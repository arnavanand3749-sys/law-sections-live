import { asyncHandler } from '../utils/helpers.js';
import * as consultationService from '../services/consultationService.js';

export const listConsultations = asyncHandler(async (req, res) => {
  const { page, limit, status } = req.query;

  const result = await consultationService.listConsultations(
    req.user.id,
    req.user.role,
    { page: parseInt(page) || 1, limit: parseInt(limit) || 20, status }
  );

  res.status(200).json({ success: true, data: result });
});

export const createConsultation = asyncHandler(async (req, res) => {
  const { lawyerId, consultationType, description, scheduledAt, userPhone, userEmail } = req.body;

  const consultation = await consultationService.createConsultation(req.user.id, {
    lawyerId,
    consultationType,
    description,
    scheduledAt,
    userPhone,
    userEmail
  });

  res.status(201).json({
    success: true,
    message: 'Consultation request submitted successfully',
    data: { consultation }
  });
});

export const updateConsultation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status, lawyerNotes, cancelledReason } = req.body;

  const consultation = await consultationService.updateConsultation(
    id,
    req.user.id,
    req.user.role,
    { status, lawyerNotes, cancelledReason }
  );

  res.status(200).json({
    success: true,
    message: `Consultation ${status ? status.toLowerCase() : 'updated'} successfully`,
    data: { consultation }
  });
});
