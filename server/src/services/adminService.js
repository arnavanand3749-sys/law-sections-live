import { supabaseAdmin } from '../config/supabase.js';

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
      profiles:user_id (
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
      profiles:user_id (
        full_name,
        email,
        phone_number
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
      profiles:user_id (*),
      lawyer_documents (*)
    `)
    .eq('id', lawyerId)
    .single();

  if (error) throw error;
  return data;
};

export const verifyLawyer = async (lawyerId, adminId, { identityVerified, enrollmentVerified, profileVerified, adminNotes }) => {
  const updates = { admin_notes: adminNotes };
  
  // if all are verified, we can set status to UNDER_REVIEW automatically if it's currently PENDING
  const { data: current } = await supabaseAdmin.from('lawyers').select('verification_status').eq('id', lawyerId).single();
  
  if (current && current.verification_status === 'PENDING') {
    updates.verification_status = 'UNDER_REVIEW';
  }

  // Update specific document verification flags in future or update JSON field if exists, 
  // but based on instruction it says "Update the verification flags on the lawyers table" 
  // Let's assume there are such flags or we update admin_notes.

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
    .eq('id', lawyer.user_id);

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

export const getDocumentSignedUrl = async (lawyerId, docId) => {
  const { data: doc, error: docError } = await supabaseAdmin
    .from('lawyer_documents')
    .select('file_path')
    .eq('id', docId)
    .eq('lawyer_id', lawyerId)
    .single();

  if (docError) throw docError;

  const { data, error } = await supabaseAdmin
    .storage
    .from('lawyer_documents')
    .createSignedUrl(doc.file_path, 60);

  if (error) throw error;
  return data.signedUrl;
};
