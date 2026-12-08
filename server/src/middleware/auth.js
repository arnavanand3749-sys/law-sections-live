import { supabaseAdmin } from '../config/supabase.js';
import { getClerkAppUser } from '../services/clerkIdentity.js';
import { AuthError, ForbiddenError } from './errorHandler.js';
import { asyncHandler } from '../utils/helpers.js';

const getAuthUser = async (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
  
  if (error || !user) {
    // Gradual migration: legacy Supabase tokens retain their old path, while
    // new Clerk session tokens are verified cryptographically by Clerk.
    return getClerkAppUser(token);
  }

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('auth_user_id', user.id)
    .single();

  if (!profile) return null;

  return {
    id: profile.id,
    authUserId: user.id,
    email: profile.email,
    fullName: profile.full_name,
    full_name: profile.full_name,
    phone: profile.phone,
    avatar_url: profile.avatar_url,
    role: profile.role
  };
};

export const authenticate = asyncHandler(async (req, res, next) => {
  const user = await getAuthUser(req);
  if (!user) {
    throw new AuthError('Invalid or missing authentication token');
  }
  req.user = user;
  next();
});

export const optionalAuth = asyncHandler(async (req, res, next) => {
  req.user = await getAuthUser(req);
  next();
});

export const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new ForbiddenError('You do not have permission to perform this action');
    }
    next();
  };
};
