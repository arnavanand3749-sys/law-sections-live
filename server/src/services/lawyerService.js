import { supabaseAdmin } from '../config/supabase.js';
import { randomUUID } from 'node:crypto';
import { AppError } from '../middleware/errorHandler.js';
import * as storageService from './storageService.js';

const mapDocType = (fieldName) => {
  const map = {
    enrollmentCert: 'ENROLLMENT_CERTIFICATE',
    enrollmentCertificate: 'ENROLLMENT_CERTIFICATE',
    govId: 'GOVERNMENT_ID',
    idProof: 'GOVERNMENT_ID',
    photo: 'PHOTO',
    profilePhoto: 'PHOTO',
    llbDegree: 'LLB_DEGREE',
    degree: 'LLB_DEGREE'
  };
  return map[fieldName] || 'OTHER';
};

const extensionForUpload = (file) => {
  // Object keys must not depend on a user's display filename: mobile browsers
  // can include Unicode spaces or other characters that Supabase rejects.
  const match = String(file.originalname || '').match(/\.([a-z0-9]{1,10})$/i);
  if (match) return `.${match[1].toLowerCase()}`;

  const mimeExtensions = {
    'application/pdf': '.pdf',
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
  };
  return mimeExtensions[file.mimetype] || '';
};

const toStringArray = (val, fallback = []) => {
  if (Array.isArray(val)) return val.map(v => String(v).trim()).filter(Boolean);
  if (typeof val === 'string' && val.trim()) {
    return val.split(',').map(v => v.trim()).filter(Boolean);
  }
  return fallback;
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
      profiles!lawyers_profile_id_fkey!inner (
        id, full_name, email, phone, avatar_url
      )
    `)
    .eq('id', id)
    .maybeSingle();

  if (error) throw new AppError(error.message, 500);
  if (!data) throw new AppError('Lawyer not found', 404);

  // Exclude internal admin notes from public view
  delete data.admin_notes;

  return data;
};

export const registerLawyer = async (profileId, lawyerData, files = {}) => {
  // Check if lawyer profile already exists
  const { data: existingLawyer, error: existingLawyerError } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('profile_id', profileId)
    .maybeSingle();

  if (existingLawyerError) throw new AppError(existingLawyerError.message, 500);
  if (existingLawyer) {
    const { count, error: documentCountError } = await supabaseAdmin
      .from('lawyer_documents')
      .select('*', { count: 'exact', head: true })
      .eq('lawyer_id', existingLawyer.id);
    if (documentCountError) throw new AppError(documentCountError.message, 500);

    // Earlier applications could have been created without document records.
    // Let the applicant submit the same form again to attach their missing documents.
    if (!count) {
      await uploadDocuments(existingLawyer.id, profileId, files);
      return existingLawyer;
    }

    throw new AppError('You have already submitted a lawyer application. Please wait for an administrator to review it.', 409);
  }

  const enrollmentNumber = lawyerData.enrollmentNumber || lawyerData.enrollment_number;
  const { data: existingEnrollment, error: enrollmentError } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('enrollment_number', enrollmentNumber)
    .maybeSingle();

  if (enrollmentError) throw new AppError(enrollmentError.message, 500);
  if (existingEnrollment) {
    throw new AppError('This Bar Council enrollment number is already linked to another application. Please check the number or contact support.', 409);
  }

  // Keep applicants as regular users until an administrator verifies the application.
  // The approval action is the only place that promotes the account to LAWYER.
  const profileUpdates = {};
  if (lawyerData.fullName) profileUpdates.full_name = lawyerData.fullName;
  if (lawyerData.phone) profileUpdates.phone = lawyerData.phone;

  await supabaseAdmin
    .from('profiles')
    .update(profileUpdates)
    .eq('id', profileId);

  const insertPayload = {
    profile_id: profileId,
    city: lawyerData.city,
    state: lawyerData.state,
    enrollment_number: enrollmentNumber,
    specialization: lawyerData.specialization,
    practice_areas: toStringArray(lawyerData.practiceAreas ?? lawyerData.practice_areas),
    experience_years: parseInt(lawyerData.experienceYears ?? lawyerData.experience_years, 10) || 0,
    languages: toStringArray(lawyerData.languages, ['Hindi', 'English']),
    consultation_fee: parseInt(lawyerData.consultationFee ?? lawyerData.consultation_fee, 10) || 0,
    bio: lawyerData.bio || null,
    education: lawyerData.education || null,
    office_details: lawyerData.officeAddress || lawyerData.office_details || null,
    professional_website: lawyerData.websiteUrl || lawyerData.professional_website || null,
    linkedin_profile: lawyerData.linkedinUrl || lawyerData.linkedin_profile || null,
    google_business: lawyerData.googleBusinessUrl || lawyerData.google_business || null,
    verification_status: 'PENDING'
  };

  // Create lawyer record
  const { data: newLawyer, error: lawyerError } = await supabaseAdmin
    .from('lawyers')
    .insert([insertPayload])
    .select()
    .single();

  if (lawyerError?.code === '23505') {
    throw new AppError('This Bar Council enrollment number is already linked to another application. Please check the number or contact support.', 409);
  }
  if (lawyerError) throw new AppError(lawyerError.message, 500);

  try {
    await uploadDocuments(newLawyer.id, profileId, files);
  } catch (error) {
    // Never leave an incomplete application that blocks the applicant from retrying.
    await supabaseAdmin.from('lawyers').delete().eq('id', newLawyer.id);
    throw error;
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
    const path = `${lawyerId}/${docType.toLowerCase()}-${randomUUID()}${extensionForUpload(file)}`;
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

    if (docError) throw new AppError(`Document record could not be saved: ${docError.message}`, 500);
    if (docData) uploads.push(docData);
  }

  return uploads;
};
