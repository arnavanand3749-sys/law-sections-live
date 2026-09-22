const { supabaseAdmin } = require('../config/supabase');
const { AppError } = require('../middleware/errorHandler');

exports.getLawyerReviews = async (lawyerId, { page = 1, limit = 10 }) => {
  const offset = (page - 1) * limit;

  const { data: reviews, count, error } = await supabaseAdmin
    .from('reviews')
    .select(`
      *,
      profiles!inner ( full_name, avatar_url )
    `, { count: 'exact' })
    .eq('lawyer_id', lawyerId)
    .eq('is_hidden', false)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw new AppError(error.message, 500);

  // Get avg rating
  const { data: ratingData } = await supabaseAdmin
    .rpc('get_lawyer_avg_rating', { p_lawyer_id: lawyerId });

  return {
    reviews,
    total: count,
    avgRating: ratingData || 0,
    page: parseInt(page),
    totalPages: Math.ceil(count / limit)
  };
};

exports.createReview = async (lawyerId, userId, { rating, reviewText }) => {
  // Check completed consultation
  const { data: consultations, error: consultError } = await supabaseAdmin
    .from('consultations')
    .select('id')
    .eq('lawyer_id', lawyerId)
    .eq('client_id', userId)
    .eq('status', 'COMPLETED')
    .limit(1);

  if (consultError || !consultations || consultations.length === 0) {
    throw new AppError('You can only review lawyers you have completed a consultation with', 403);
  }

  // Check existing review for this consultation (if mapping existed, but here we just check if user already reviewed lawyer generally or map by consultation)
  // Simple check: user hasn't reviewed lawyer yet
  const { data: existingReview } = await supabaseAdmin
    .from('reviews')
    .select('id')
    .eq('lawyer_id', lawyerId)
    .eq('reviewer_id', userId)
    .single();

  if (existingReview) {
    throw new AppError('You have already reviewed this lawyer', 400);
  }

  const { data: newReview, error: reviewError } = await supabaseAdmin
    .from('reviews')
    .insert([{
      lawyer_id: lawyerId,
      reviewer_id: userId,
      rating,
      review_text: reviewText
    }])
    .select()
    .single();

  if (reviewError) throw new AppError(reviewError.message, 500);

  return newReview;
};
