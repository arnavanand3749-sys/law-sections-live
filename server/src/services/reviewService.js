import { supabaseAdmin } from '../config/supabase.js';
import { AppError, ValidationError } from '../middleware/errorHandler.js';

export const getLawyerReviews = async (lawyerId, { page = 1, limit = 10 } = {}) => {
  const offset = (page - 1) * limit;

  const { data: reviews, count, error } = await supabaseAdmin
    .from('lawyer_reviews')
    .select(`
      *,
      user:profiles!lawyer_reviews_user_id_fkey(full_name, avatar_url)
    `, { count: 'exact' })
    .eq('lawyer_id', lawyerId)
    .eq('is_hidden', false)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw new AppError(error.message, 500);

  // Compute average rating
  const { data: allRatings } = await supabaseAdmin
    .from('lawyer_reviews')
    .select('rating')
    .eq('lawyer_id', lawyerId)
    .eq('is_hidden', false);

  const avgRating = allRatings && allRatings.length > 0
    ? Number((allRatings.reduce((sum, r) => sum + r.rating, 0) / allRatings.length).toFixed(1))
    : 0;

  return {
    reviews: reviews || [],
    total: count || 0,
    avgRating,
    page: parseInt(page),
    totalPages: Math.ceil((count || 0) / limit)
  };
};

export const createReview = async (lawyerId, userId, { rating, reviewText, consultationId }) => {
  // Check completed consultation if consultationId provided or check any completed consultation
  let consultQuery = supabaseAdmin
    .from('consultations')
    .select('id')
    .eq('lawyer_id', lawyerId)
    .eq('user_id', userId)
    .eq('status', 'COMPLETED');

  if (consultationId) {
    consultQuery = consultQuery.eq('id', consultationId);
  }

  const { data: consultations, error: consultError } = await consultQuery.limit(1);

  if (consultError || !consultations || consultations.length === 0) {
    throw new AppError('You can only review lawyers after completing a consultation with them', 403);
  }

  const validConsultationId = consultations[0].id;

  // Check if review already exists for this consultation
  const { data: existingReview } = await supabaseAdmin
    .from('lawyer_reviews')
    .select('id')
    .eq('consultation_id', validConsultationId)
    .single();

  if (existingReview) {
    throw new ValidationError('You have already submitted a review for this consultation');
  }

  const { data: newReview, error: reviewError } = await supabaseAdmin
    .from('lawyer_reviews')
    .insert([{
      lawyer_id: lawyerId,
      user_id: userId,
      consultation_id: validConsultationId,
      rating: parseInt(rating),
      review_text: reviewText
    }])
    .select()
    .single();

  if (reviewError) throw new AppError(reviewError.message, 500);

  return newReview;
};
