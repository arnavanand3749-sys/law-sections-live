import { asyncHandler } from '../utils/helpers.js';
import * as reviewService from '../services/reviewService.js';

export const getLawyerReviews = asyncHandler(async (req, res) => {
  const lawyerId = req.params.id;
  const result = await reviewService.getLawyerReviews(lawyerId, req.query);
  res.status(200).json({
    success: true,
    data: result
  });
});

export const createReview = asyncHandler(async (req, res) => {
  const lawyerId = req.params.id;
  const userId = req.user.id;
  const { rating, reviewText, consultationId } = req.body;
  const review = await reviewService.createReview(lawyerId, userId, { rating, reviewText, consultationId });
  res.status(201).json({
    success: true,
    message: 'Review submitted successfully',
    data: { review }
  });
});
