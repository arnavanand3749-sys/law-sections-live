const reviewService = require('../services/reviewService');
const { catchAsync } = require('../middleware/errorHandler');

exports.listLawyerReviews = catchAsync(async (req, res) => {
  const { lawyerId } = req.params;
  const result = await reviewService.getLawyerReviews(lawyerId, req.query);
  res.status(200).json({
    status: 'success',
    data: result
  });
});

exports.createReview = catchAsync(async (req, res) => {
  const { lawyerId } = req.params;
  const userId = req.user.id;
  const review = await reviewService.createReview(lawyerId, userId, req.body);
  res.status(201).json({
    status: 'success',
    data: review
  });
});
