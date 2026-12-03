import { supabaseAdmin } from '../config/supabase.js';
import { NotFoundError, ValidationError, ForbiddenError } from '../middleware/errorHandler.js';

export const listConsultations = async (userId, role, { page = 1, limit = 20, status }) => {
  const offset = (page - 1) * limit;

  let query = supabaseAdmin
    .from('consultations')
    .select(`
      *,
      lawyer:lawyers(
        id,
        specialization,
        profile_photo_url,
        profile:profiles!lawyers_profile_id_fkey(full_name, email)
      ),
      user:profiles!consultations_user_id_fkey(full_name, email, phone)
    `, { count: 'exact' });

  // Filter based on role
  if (role === 'LAWYER') {
    const { data: lawyerRecord } = await supabaseAdmin
      .from('lawyers')
      .select('id')
      .eq('profile_id', userId)
      .single();

    if (!lawyerRecord) throw new NotFoundError('Lawyer profile not found');
    query = query.eq('lawyer_id', lawyerRecord.id);
  } else {
    query = query.eq('user_id', userId);
  }

  if (status) {
    query = query.eq('status', status);
  }

  const { data, count, error } = await query
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;

  return {
    consultations: data || [],
    total: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit)
  };
};

export const createConsultation = async (userId, {
  lawyerId,
  consultationType,
  description,
  scheduledAt,
  userPhone,
  userEmail
}) => {
  // Verify the lawyer exists and is verified
  const { data: lawyer, error: lawyerError } = await supabaseAdmin
    .from('lawyers')
    .select('id, consultation_fee, verification_status, profile_id')
    .eq('id', lawyerId)
    .single();

  if (lawyerError || !lawyer) {
    throw new NotFoundError('Lawyer not found');
  }

  if (lawyer.verification_status !== 'VERIFIED') {
    throw new ValidationError('Cannot book consultation with an unverified lawyer');
  }

  // Prevent booking with yourself
  if (lawyer.profile_id === userId) {
    throw new ValidationError('You cannot book a consultation with yourself');
  }

  // Check for existing pending/confirmed consultation with same lawyer
  const { data: existing } = await supabaseAdmin
    .from('consultations')
    .select('id')
    .eq('lawyer_id', lawyerId)
    .eq('user_id', userId)
    .in('status', ['REQUESTED', 'CONFIRMED'])
    .limit(1);

  if (existing && existing.length > 0) {
    throw new ValidationError('You already have a pending or confirmed consultation with this lawyer');
  }

  const { data, error } = await supabaseAdmin
    .from('consultations')
    .insert({
      lawyer_id: lawyerId,
      user_id: userId,
      consultation_type: consultationType || 'In-Person',
      description,
      scheduled_at: scheduledAt || null,
      amount: lawyer.consultation_fee || 0,
      payment_status: 'PENDING',
      status: 'REQUESTED',
      user_phone: userPhone,
      user_email: userEmail
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateConsultation = async (consultationId, userId, role, { status, lawyerNotes, cancelledReason }) => {
  // Fetch the consultation
  const { data: consultation, error: fetchError } = await supabaseAdmin
    .from('consultations')
    .select(`
      *,
      lawyer:lawyers(id, profile_id)
    `)
    .eq('id', consultationId)
    .single();

  if (fetchError || !consultation) {
    throw new NotFoundError('Consultation not found');
  }

  // Authorization check
  const isUser = consultation.user_id === userId;
  const isLawyer = consultation.lawyer?.profile_id === userId;

  if (!isUser && !isLawyer && role !== 'ADMIN') {
    throw new ForbiddenError('You are not authorized to update this consultation');
  }

  // Status transition validation
  const allowedTransitions = {
    REQUESTED: {
      LAWYER: ['CONFIRMED', 'REJECTED'],
      USER: ['CANCELLED'],
      ADMIN: ['CONFIRMED', 'REJECTED', 'CANCELLED']
    },
    CONFIRMED: {
      LAWYER: ['COMPLETED', 'CANCELLED'],
      USER: ['CANCELLED'],
      ADMIN: ['COMPLETED', 'CANCELLED']
    }
  };

  if (status) {
    const currentStatus = consultation.status;
    const userType = role === 'ADMIN' ? 'ADMIN' : (isLawyer ? 'LAWYER' : 'USER');
    const allowed = allowedTransitions[currentStatus]?.[userType] || [];

    if (!allowed.includes(status)) {
      throw new ValidationError(
        `Cannot change status from ${currentStatus} to ${status}. Allowed: ${allowed.join(', ') || 'none'}`
      );
    }
  }

  const updateData = {};
  if (status) updateData.status = status;
  if (lawyerNotes && isLawyer) updateData.lawyer_notes = lawyerNotes;
  if (status === 'CANCELLED') {
    updateData.cancelled_by = userId;
    updateData.cancelled_reason = cancelledReason || null;
  }
  if (status === 'COMPLETED') {
    updateData.completed_at = new Date().toISOString();
  }

  const { data, error } = await supabaseAdmin
    .from('consultations')
    .update(updateData)
    .eq('id', consultationId)
    .select()
    .single();

  if (error) throw error;
  return data;
};
