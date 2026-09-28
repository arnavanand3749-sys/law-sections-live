import { supabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import * as storageService from './storageService.js';

const mapDocType = (fieldName) => {
  const map = {
    enrollmentCert: 'ENROLLMENT_CERTIFICATE',
    govId: 'GOVERNMENT_ID',
    photo: 'PHOTO',
    profilePhoto: 'PHOTO',
    llbDegree: 'LLB_DEGREE'
  };
  return map[fieldName] || 'OTHER';
};

export const getVerifiedLawyers = async ({
  page = 1,
  limit = 10,
  search,
  specialization,
  city,
  language,
  minExperience,
  maxFee,
  sortBy = 'rating'
}) => {
  let query = supabaseAdmin
    .from('lawyer_directory')
    .select('*', { count: 'exact' });

  if (search) {
    query = query.or(`full_name.ilike.%${search}%,specialization.ilike.%${search}%,city.ilike.%${search}%,bio.ilike.%${search}%`);
  }

  if (specialization) query = query.eq('specialization', specialization);
  if (city) query = query.eq('city', city);
  if (language) query = query.contains('languages', [language]);
  if (minExperience) query = query.gte('experience_years', parseInt(minExperience));
  if (maxFee) query = query.lte('consultation_fee', parseInt(maxFee));

  switch (sortBy) {
    case 'experience':
      query = query.order('experience_years', { ascending: false });
      break;
    case 'fee_low':
      query = query.order('consultation_fee', { ascending: true });
      break;
    case 'fee_high':
      query = query.order('consultation_fee', { ascending: false });
      break;
    case 'rating':
    default:
      query = query.order('avg_rating', { ascending: false });
      break;
  }

  const offset = (page - 1) * limit;
  query = query.range(offset, offset + limit - 1);

  const { data, count, error } = await query;
  if (error) throw new AppError(error.message, 500);

  return {
    lawyers: data || [],
    total: count || 0,
    page: parseInt(page),
    totalPages: Math.ceil((count || 0) / limit)
  };
};

export const getLawyerById = async (id) => {
  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .select(`
      *,
      profiles!inner (
        id, full_name, email, phone, avatar_url
      )
    `)
    .eq('id', id)
    .single();

  if (error || !data) throw new AppError('Lawyer not found', 404);

  // Exclude internal admin notes from public view
  delete data.admin_notes;

  return data;
};

export const registerLawyer = async (profileId, lawyerData, files = {}) => {
  // Check if lawyer profile already exists
  const { data: existingLawyer } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('profile_id', profileId)
    .single();

  if (existingLawyer) {
    throw new AppError('User already has a registered lawyer profile', 400);
  }

  // Update profile role
  await supabaseAdmin
    .from('profiles')
    .update({ role: 'LAWYER' })
    .eq('id', profileId);

  // Create lawyer record
  const { data: newLawyer, error: lawyerError } = await supabaseAdmin
    .from('lawyers')
    .insert([{
      ...lawyerData,
      profile_id: profileId,
      verification_status: 'PENDING'
    }])
    .select()
    .single();

  if (lawyerError) throw new AppError(lawyerError.message, 500);

  // Upload documents if any provided
  const fileList = Array.isArray(files)
    ? files
    : Object.values(files).flat().filter(Boolean);

  for (const file of fileList) {
    const docType = mapDocType(file.fieldname);
    const path = `${newLawyer.id}/${Date.now()}_${file.originalname}`;
    await storageService.uploadFile('lawyer-documents', path, file);

    await supabaseAdmin.from('lawyer_documents').insert([{
      lawyer_id: newLawyer.id,
      document_type: docType,
      storage_path: path,
      file_name: file.originalname,
      file_size: file.size,
      mime_type: file.mimetype,
      verification_status: 'PENDING'
    }]);
  }

  return newLawyer;
};

export const updateLawyer = async (lawyerId, profileId, data) => {
  const { data: lawyer, error: fetchError } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('id', lawyerId)
    .eq('profile_id', profileId)
    .single();

  if (fetchError || !lawyer) throw new AppError('Unauthorized or lawyer not found', 403);

  const allowedFields = [
    'bio', 'education', 'consultation_fee', 'office_details',
    'languages', 'practice_areas', 'consultation_types',
    'professional_website', 'linkedin_profile'
  ];

  const updateData = {};
  for (const field of allowedFields) {
    if (data[field] !== undefined) updateData[field] = data[field];
  }

  const { data: updatedLawyer, error: updateError } = await supabaseAdmin
    .from('lawyers')
    .update(updateData)
    .eq('id', lawyerId)
    .select()
    .single();

  if (updateError) throw new AppError(updateError.message, 500);
  return updatedLawyer;
};

export const uploadDocuments = async (lawyerId, profileId, files = []) => {
  const { data: lawyer, error: fetchError } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('id', lawyerId)
    .eq('profile_id', profileId)
    .single();

  if (fetchError || !lawyer) throw new AppError('Unauthorized or lawyer not found', 403);

  const fileList = Array.isArray(files) ? files : Object.values(files).flat().filter(Boolean);
  const uploads = [];

  for (const file of fileList) {
    const docType = mapDocType(file.fieldname);
    const path = `${lawyerId}/${Date.now()}_${file.originalname}`;
    await storageService.uploadFile('lawyer-documents', path, file);

    const { data: docData, error: docError } = await supabaseAdmin
      .from('lawyer_documents')
      .insert([{
        lawyer_id: lawyerId,
        document_type: docType,
        storage_path: path,
        file_name: file.originalname,
        file_size: file.size,
        mime_type: file.mimetype,
        verification_status: 'PENDING'
      }])
      .select()
      .single();

    if (!docError && docData) uploads.push(docData);
  }

  return uploads;
};
