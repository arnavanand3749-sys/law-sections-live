const { supabaseAdmin } = require('../config/supabase');
const { AppError } = require('../middleware/errorHandler');
const storageService = require('./storageService');

exports.getVerifiedLawyers = async ({ page = 1, limit = 10, search, specialization, city, language, minExperience, maxFee, sortBy = 'rating' }) => {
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
    lawyers: data,
    total: count,
    page: parseInt(page),
    totalPages: Math.ceil(count / limit)
  };
};

exports.getLawyerById = async (id) => {
  const { data, error } = await supabaseAdmin
    .from('lawyers')
    .select(`
      *,
      profiles!inner (
        id, full_name, avatar_url, city, state
      )
    `)
    .eq('id', id)
    .eq('verification_status', 'VERIFIED')
    .single();

  if (error || !data) throw new AppError('Lawyer not found or not verified', 404);

  // Exclude admin notes
  delete data.admin_notes;
  delete data.verification_notes;

  return data;
};

exports.registerLawyer = async (profileData, lawyerData, documents, files) => {
  // Check if user already has lawyer record
  const { data: existingLawyer } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('profile_id', profileData.id)
    .single();
    
  if (existingLawyer) {
    throw new AppError('User already has a registered lawyer profile', 400);
  }

  // Update profile role
  await supabaseAdmin
    .from('profiles')
    .update({ role: 'LAWYER' })
    .eq('id', profileData.id);

  // Create lawyer record
  const { data: newLawyer, error: lawyerError } = await supabaseAdmin
    .from('lawyers')
    .insert([{
      ...lawyerData,
      profile_id: profileData.id,
      verification_status: 'PENDING'
    }])
    .select()
    .single();

  if (lawyerError) throw new AppError(lawyerError.message, 500);

  // Process documents
  if (files && files.length > 0) {
    for (let file of files) {
      const path = `${newLawyer.id}/${Date.now()}_${file.originalname}`;
      await storageService.uploadFile('lawyer-documents', path, file);
      
      await supabaseAdmin.from('lawyer_documents').insert([{
        lawyer_id: newLawyer.id,
        document_type: file.fieldname || 'other',
        file_path: path,
        status: 'PENDING'
      }]);
    }
  }

  return newLawyer;
};

exports.updateLawyer = async (lawyerId, profileId, data) => {
  // Verify ownership
  const { data: lawyer, error: fetchError } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('id', lawyerId)
    .eq('profile_id', profileId)
    .single();

  if (fetchError || !lawyer) throw new AppError('Unauthorized or not found', 403);

  // Allowed fields
  const allowedFields = [
    'bio', 'education', 'consultation_fee', 'office_details',
    'languages', 'practice_areas', 'consultation_types',
    'professional_website', 'linkedin_profile', 'availability_schedule'
  ];
  
  const updateData = {};
  for (let field of allowedFields) {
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

exports.uploadDocuments = async (lawyerId, profileId, files) => {
  const { data: lawyer, error: fetchError } = await supabaseAdmin
    .from('lawyers')
    .select('id')
    .eq('id', lawyerId)
    .eq('profile_id', profileId)
    .single();

  if (fetchError || !lawyer) throw new AppError('Unauthorized or not found', 403);

  const uploads = [];
  if (files && files.length > 0) {
    for (let file of files) {
      const path = `${lawyerId}/${Date.now()}_${file.originalname}`;
      await storageService.uploadFile('lawyer-documents', path, file);
      
      const { data: docData } = await supabaseAdmin.from('lawyer_documents').insert([{
        lawyer_id: lawyerId,
        document_type: file.fieldname || 'other',
        file_path: path,
        status: 'PENDING'
      }]).select().single();
      
      uploads.push(docData);
    }
  }

  return uploads;
};
