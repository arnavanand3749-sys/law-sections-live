import { asyncHandler } from '../utils/helpers.js';
import { supabaseAdmin, createUserClient } from '../config/supabase.js';
import { createClient } from '@supabase/supabase-js';
import { ValidationError, AuthError } from '../middleware/errorHandler.js';
import { env } from '../config/env.js';

// Create a fresh anon client for signInWithPassword so we never pollute supabaseAdmin
const getAnonClient = () => createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

export const signup = asyncHandler(async (req, res) => {
  const { fullName, email, password, phone } = req.body;
  if (!fullName || !email || !password || !phone) {
    throw new ValidationError('Please provide full name, email, password, and phone number');
  }

  const normalizedEmail = email.trim().toLowerCase();
  const { data: existingProfile } = await supabaseAdmin
    .from('profiles')
    .select('id')
    .eq('email', normalizedEmail)
    .maybeSingle();

  if (existingProfile) {
    throw new ValidationError('An account with this email already exists');
  }

  const requestOrigin = req.get('origin');
  const isVercelOrigin = typeof requestOrigin === 'string'
    && /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(requestOrigin);
  const configuredClientUrl = (env.CLIENT_URL || 'http://localhost:3000').split(',')[0].trim();
  const clientUrl = (isVercelOrigin ? requestOrigin : configuredClientUrl).replace(/\/$/, '');

  // Use Supabase's public signup API rather than the admin API so the
  // project's email-confirmation policy is enforced and a real confirmation
  // email is sent. The service role remains limited to creating the app profile.
  const anonClient = getAnonClient();
  const { data: authData, error: authError } = await anonClient.auth.signUp({
    email: normalizedEmail,
    password,
    options: {
      // This is deliberately stored outside the public profile until the SMS
      // OTP succeeds. It lets the same signup continue securely after the
      // user opens their email confirmation link on another device.
      data: { full_name: fullName, pending_phone: phone },
      emailRedirectTo: `${clientUrl}/login?emailVerified=1`
    }
  });

  if (authError) {
    throw new ValidationError(authError.message);
  }

  const user = authData.user;

  // 2. Insert profile via admin client (bypasses RLS)
  const { data: profileData, error: profileError } = await supabaseAdmin
    .from('profiles')
    .insert({
      auth_user_id: user.id,
      full_name: fullName,
      email: normalizedEmail,
      role: 'USER',
    })
    .select()
    .single();

  if (profileError) {
    await supabaseAdmin.auth.admin.deleteUser(user.id);
    throw new AuthError(profileError.message);
  }

  res.status(201).json({
    success: true,
    message: 'Check your email to confirm your account before signing in',
    data: {
      user: profileData,
      requiresEmailVerification: true
    }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    throw new ValidationError('Please provide email and password');
  }

  // Use a SEPARATE anon client for signInWithPassword
  const anonClient = getAnonClient();
  const { data, error } = await anonClient.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new AuthError('Invalid credentials');
  }

  // Fetch profile using admin client (bypasses RLS)
  let { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('auth_user_id', data.user.id)
    .maybeSingle();

  if (profileError) {
    throw new AuthError('Failed to fetch user profile');
  }

  // Auto-create profile if auth user exists without a profile row
  if (!profile) {
    const fallbackName = data.user.user_metadata?.full_name || email.split('@')[0];
    const { data: createdProfile, error: createError } = await supabaseAdmin
      .from('profiles')
      .insert({
        auth_user_id: data.user.id,
        full_name: fallbackName,
        email: data.user.email || email,
        role: 'USER'
      })
      .select()
      .single();

    if (createError) {
      throw new AuthError('Failed to initialize user profile');
    }
    profile = createdProfile;
  }

  res.status(200).json({
    success: true,
    message: 'Logged in successfully',
    data: {
      session: data.session,
      user: profile
    }
  });
});

export const logout = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, message: 'Logged out successfully' });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    throw new ValidationError('Please provide an email');
  }

  // Prefer the actual, trusted Vercel origin that initiated this request. This
  // avoids sending production users to a stale localhost CLIENT_URL while
  // keeping local development reset links local. Only Vercel-hosted origins
  // are accepted from the request header; any other value falls back to the
  // server-side configuration.
  const requestOrigin = req.get('origin');
  const isVercelOrigin = typeof requestOrigin === 'string'
    && /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(requestOrigin);
  const configuredClientUrl = (env.CLIENT_URL || 'http://localhost:3000').split(',')[0].trim();
  const clientUrl = isVercelOrigin ? requestOrigin : configuredClientUrl;

  const { error } = await supabaseAdmin.auth.resetPasswordForEmail(email, {
    redirectTo: `${clientUrl.replace(/\/$/, '')}/reset-password`,
  });

  // Supabase returns delivery and rate-limit failures in the response instead
  // of throwing. Surface them to the UI so users are not told an email was
  // sent when the provider rejected it.
  if (error) {
    throw new ValidationError(error.message);
  }

  res.status(200).json({ success: true, message: 'Password reset link sent (if email exists)' });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = req.user;
  let data = { ...user };

  // Include the applicant's own lawyer record even before approval. This lets
  // the dashboard explain why lawyer controls are not available yet.
  const { data: lawyerRecord } = await supabaseAdmin
    .from('lawyers')
    .select('*')
    .eq('profile_id', user.id)
    .maybeSingle();

  if (lawyerRecord) {
    data.lawyer = lawyerRecord;
  }

  res.status(200).json({ success: true, data: { user: data } });
});

export const updateMe = asyncHandler(async (req, res) => {
  const { fullName, phone, avatar_url } = req.body;
  const userId = req.user.id;

  const updates = {};
  if (fullName !== undefined) updates.full_name = fullName;
  if (phone !== undefined) updates.phone = phone;
  if (avatar_url !== undefined) updates.avatar_url = avatar_url;

  const { data, error } = await supabaseAdmin
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    throw new AuthError(error.message);
  }

  res.status(200).json({ success: true, message: 'Profile updated', data: { user: data } });
});
