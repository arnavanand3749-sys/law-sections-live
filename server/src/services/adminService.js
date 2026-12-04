import { supabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';

const toStringArray = (value, fallback = []) => {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === 'string') return value.split(',').map((item) => item.trim()).filter(Boolean);
  return fallback;
};

export const getDashboardStats = async () => {
  // Query the admin_dashboard_stats view
  const { data: statsData, error: statsError } = await supabaseAdmin
    .from('admin_dashboard_stats')
    .select('*')
    .single();

  if (statsError && statsError.code !== 'PGRST116') {
    throw statsError;
  }

  const { data: recentApps, error: recentError } = await supabaseAdmin
    .from('lawyers')
    .select(`
      id,
      verification_status,
      created_at,
      profiles!lawyers_profile_id_fkey (
        full_name,
        email
      )
    `)
    .order('created_at', { ascending: false })
    .limit(5);

  if (recentError) throw recentError;

  return {
    stats: statsData || {
      total_users: 0,
      total_lawyers: 0,
      pending_applications: 0,
      verified_lawyers: 0,
      rejected_applications: 0,
      total_consultations: 0
    },
    recentApplications: recentApps
  };
};

export const getAllLawyers = async ({ page = 1, limit = 10, status, search, city, specialization }) => {
  let query = supabaseAdmin
    .from('lawyers')
    .select(`
      id,
      verification_status,
      enrollment_number,
      specialization,
      city,
      created_at,
      profiles!lawyers_profile_id_fkey (
        full_name,
        email,
        phone
      )
    `, { count: 'exact' });

  if (status && status !== 'ALL') {
    query = query.eq('verification_status', status);
  }
  if (city) {
    query = query.eq('city', city);
  }
  if (specialization) {
    query = query.eq('specialization', specialization);
  }
  
  if (search) {
    // Note: Supabase doesn't support an easy nested ilike in single query via standard client 
    // unless using rpc or specific joins. As a workaround we can filter by profiles.full_name or email 
    // if using PostgREST syntax like profiles.full_name.ilike.%search% but it's tricky.
    // Let's filter on enrollment number directly for now or use inner join if possible.
    // Standard approach:
    query = query.or(`enrollment_number.ilike.%${search}%`);
  }

  const offset = (page - 1) * limit;
  query = query.range(offset, offset + limit - 1).order('created_at', { ascending: false });

  const { data, count, error } = await query;
  if (error) throw error;

  return {
    lawyers: data,
    total: count,
    page: Number(page),
    totalPages: Math.ceil(count / limit)
  };
};

export const getLawyerDetail = async (lawyerId) => {
  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .select(`
      *,
      profiles!lawyers_profile_id_fkey (*),
      lawyer_documents (*)
    `)
    .eq('id', lawyerId)
    .single();

  if (error) throw error;
  return data;
};

export const verifyLawyer = async (lawyerId, adminId, { identityVerified, enrollmentVerified, profileVerified, adminNotes }) => {
  const updates = {};
  if (adminNotes !== undefined) updates.admin_notes = adminNotes;
  if (identityVerified !== undefined) updates.identity_verified = Boolean(identityVerified);
  if (enrollmentVerified !== undefined) updates.enrollment_verified = Boolean(enrollmentVerified);
  if (profileVerified !== undefined) updates.profile_verified = Boolean(profileVerified);

  const { data: current } = await supabaseAdmin.from('lawyers').select('verification_status').eq('id', lawyerId).single();
  
  if (current && current.verification_status === 'PENDING') {
    updates.verification_status = 'UNDER_REVIEW';
  }

  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .update(updates)
    .eq('id', lawyerId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const approveLawyer = async (lawyerId, adminId) => {
  // 1. Update lawyer record
  const { data: lawyer, error: lawyerError } = await supabaseAdmin
    .from('lawyers')
    .update({
      verification_status: 'VERIFIED',
      identity_verified: true,
      enrollment_verified: true,
      profile_verified: true,
      approved_by: adminId,
      approved_at: new Date().toISOString()
    })
    .eq('id', lawyerId)
    .select()
    .single();

  if (lawyerError) throw lawyerError;

  // 2. Update user profile role
  const { error: profileError } = await supabaseAdmin
    .from('profiles')
    .update({ role: 'LAWYER' })
    .eq('id', lawyer.profile_id);

  if (profileError) throw profileError;

  return lawyer;
};

export const rejectLawyer = async (lawyerId, adminId, reason) => {
  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .update({
      verification_status: 'REJECTED',
      rejected_reason: reason
    })
    .eq('id', lawyerId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const suspendLawyer = async (lawyerId, adminId, reason) => {
  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .update({
      verification_status: 'SUSPENDED',
      admin_notes: reason
    })
    .eq('id', lawyerId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const createLawyerForExistingUser = async (adminId, lawyerData) => {
  const requiredFields = ['email', 'city', 'state', 'enrollmentNumber', 'specialization'];
  const missingField = requiredFields.find((field) => !String(lawyerData[field] || '').trim());
  if (missingField) throw new AppError('Please complete all required lawyer details', 400);

  const email = lawyerData.email.trim().toLowerCase();
  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('id, full_name')
    .eq('email', email)
    .maybeSingle();

  if (profileError) throw profileError;
  if (!profile) throw new AppError('No registered user exists with that email address', 404);

  const { data: existingLawyer, error: existingError } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('profile_id', profile.id)
    .maybeSingle();
  if (existingError) throw existingError;
  if (existingLawyer) throw new AppError('This user already has a lawyer profile', 409);

  const { error: profileUpdateError } = await supabaseAdmin
    .from('profiles')
    .update({
      full_name: lawyerData.fullName?.trim() || profile.full_name,
      role: 'LAWYER'
    })
    .eq('id', profile.id);
  if (profileUpdateError) throw profileUpdateError;

  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .insert({
      profile_id: profile.id,
      city: lawyerData.city.trim(),
      state: lawyerData.state.trim(),
      enrollment_number: lawyerData.enrollmentNumber.trim(),
      specialization: lawyerData.specialization.trim(),
      practice_areas: toStringArray(lawyerData.practiceAreas),
      experience_years: Number(lawyerData.experienceYears) || 0,
      languages: toStringArray(lawyerData.languages, ['Hindi', 'English']),
      consultation_fee: Number(lawyerData.consultationFee) || 0,
      consultation_types: toStringArray(lawyerData.consultationTypes, ['In-Person', 'Phone', 'Video']),
      bio: lawyerData.bio?.trim() || null,
      education: lawyerData.education?.trim() || null,
      office_details: lawyerData.officeDetails?.trim() || null,
      verification_status: 'PENDING',
      admin_notes: `Created by administrator ${adminId}`
    })
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const archiveLawyer = async (lawyerId, adminId, reason) => {
  const { data: lawyer, error: lookupError } = await supabaseAdmin
    .from('lawyers')
    .select('profile_id')
    .eq('id', lawyerId)
    .single();
  if (lookupError) throw lookupError;

  const archivedNote = `Archived by administrator ${adminId}${reason ? `: ${reason.trim()}` : ''}`;
  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .update({ verification_status: 'SUSPENDED', admin_notes: archivedNote })
    .eq('id', lawyerId)
    .select()
    .single();
  if (error) throw error;

  const { error: profileError } = await supabaseAdmin
    .from('profiles')
    .update({ role: 'USER' })
    .eq('id', lawyer.profile_id);
  if (profileError) throw profileError;
  return data;
};

export const getDocumentSignedUrl = async (lawyerId, docId) => {
  const { data: doc, error: docError } = await supabaseAdmin
    .from('lawyer_documents')
    .select('storage_path')
    .eq('id', docId)
    .eq('lawyer_id', lawyerId)
    .single();

  if (docError) throw docError;

  const { data, error } = await supabaseAdmin
    .storage
    .from('lawyer-documents')
    .createSignedUrl(doc.storage_path, 60);

  if (error) throw error;
  return data.signedUrl;
};
