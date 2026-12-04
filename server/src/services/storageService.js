import { supabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';

// A fresh Supabase project does not contain application buckets by default.
// Keep legal documents private and create their bucket with the service role
// the first time the application needs it.
const ensuredBuckets = new Set();

const ensureBucket = async (bucket) => {
  if (ensuredBuckets.has(bucket)) return;

  const { error } = await supabaseAdmin.storage.createBucket(bucket, {
    public: false,
    fileSizeLimit: '10MB'
  });

  // Supabase returns an "already exists" error when another request (or a
  // previous deployment) has created the bucket. That is the desired state.
  if (error && !/already exists|duplicate|exists/i.test(error.message || '')) {
    throw new AppError(`Storage setup failed: ${error.message}`, 500);
  }

  ensuredBuckets.add(bucket);
};

export const uploadFile = async (bucket, path, file) => {
  await ensureBucket(bucket);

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

export const getSignedUrl = async (bucket, path, expiresIn = 3600) => {
  const { data, error } = await supabaseAdmin
    .storage
    .from(bucket)
    .createSignedUrl(path, expiresIn);

  if (error) {
    throw new AppError(`Failed to generate signed URL: ${error.message}`, 500);
  }
  return data.signedUrl;
};

export const deleteFile = async (bucket, path) => {
  const { error } = await supabaseAdmin
    .storage
    .from(bucket)
    .remove([path]);

  if (error) {
    throw new AppError(`Failed to delete file: ${error.message}`, 500);
  }
  return true;
};
