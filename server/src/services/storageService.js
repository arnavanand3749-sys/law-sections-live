const { supabaseAdmin } = require('../config/supabase');
const { AppError } = require('../middleware/errorHandler');

exports.uploadFile = async (bucket, path, file) => {
  const { data, error } = await supabaseAdmin
    .storage
    .from(bucket)
    .upload(path, file.buffer, {
      contentType: file.mimetype,
      upsert: true
    });

  if (error) {
    throw new AppError(`Storage upload failed: ${error.message}`, 500);
  }
  return data;
};

exports.getSignedUrl = async (bucket, path, expiresIn = 3600) => {
  const { data, error } = await supabaseAdmin
    .storage
    .from(bucket)
    .createSignedUrl(path, expiresIn);

  if (error) {
    throw new AppError(`Failed to generate signed URL: ${error.message}`, 500);
  }
  return data.signedUrl;
};

exports.deleteFile = async (bucket, path) => {
  const { error } = await supabaseAdmin
    .storage
    .from(bucket)
    .remove([path]);

  if (error) {
    throw new AppError(`Failed to delete file: ${error.message}`, 500);
  }
  return true;
};
