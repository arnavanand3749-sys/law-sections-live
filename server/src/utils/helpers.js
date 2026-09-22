import crypto from 'crypto';

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export const hashIP = (ip) => {
  if (!ip) return null;
  return crypto.createHash('sha256').update(ip).digest('hex');
};

export const paginate = (query, page = 1, limit = 10) => {
  const from = (page - 1) * limit;
  const to = from + limit - 1;
  return query.range(from, to);
};
