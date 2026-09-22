const lawyerService = require('../services/lawyerService');
const { catchAsync } = require('../middleware/errorHandler');

exports.listLawyers = catchAsync(async (req, res) => {
  const result = await lawyerService.getVerifiedLawyers(req.query);
  res.status(200).json({
    status: 'success',
    data: result
  });
});

exports.getLawyer = catchAsync(async (req, res) => {
  const lawyer = await lawyerService.getLawyerById(req.params.id);
  res.status(200).json({
    status: 'success',
    data: lawyer
  });
});

exports.registerLawyer = catchAsync(async (req, res) => {
  // Assuming req.user is set by auth middleware
  // Assuming req.files is set by multer
  const profileData = { id: req.user.id };
  const lawyerData = req.body;
  
  const lawyer = await lawyerService.registerLawyer(profileData, lawyerData, req.body.documents, req.files);
  
  res.status(201).json({
    status: 'success',
    data: lawyer
  });
});

exports.updateLawyer = catchAsync(async (req, res) => {
  const lawyer = await lawyerService.updateLawyer(req.params.id, req.user.id, req.body);
  res.status(200).json({
    status: 'success',
    data: lawyer
  });
});

exports.uploadDocuments = catchAsync(async (req, res) => {
  const docs = await lawyerService.uploadDocuments(req.params.id, req.user.id, req.files);
  res.status(200).json({
    status: 'success',
    data: docs
  });
});
