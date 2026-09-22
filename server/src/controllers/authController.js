import { asyncHandler } from '../utils/helpers.js';
import { supabaseAdmin } from '../config/supabase.js';
import { ValidationError, AuthError } from '../middleware/errorHandler.js';

export const signup = asyncHandler(async (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    throw new ValidationError('Please provide full name, email, and password');
  }

  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (authError) {
    throw new AuthError(authError.message);
  }

  const user = authData.user;

  const { data: profileData, error: profileError } = await supabaseAdmin
    .from('profiles')
    .insert({
      auth_user_id: user.id,
      full_name: fullName,
      email,
      role: 'USER',
    })
    .select()
    .single();

  if (profileError) {
    // Attempt rollback
    await supabaseAdmin.auth.admin.deleteUser(user.id);
    throw new AuthError(profileError.message);
  }

  const { data: loginData, error: loginError } = await supabaseAdmin.auth.signInWithPassword({
    email,
    password,
  });

  if (loginError) {
    throw new AuthError(loginError.message);
  }

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: profileData,
      session: loginData.session
    }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    throw new ValidationError('Please provide email and password');
  }

  const { data, error } = await supabaseAdmin.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new AuthError('Invalid credentials');
  }

  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('auth_user_id', data.user.id)
    .single();

  if (profileError) {
    throw new AuthError('Failed to fetch user profile');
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

  await supabaseAdmin.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password`,
  });

  res.status(200).json({ success: true, message: 'Password reset link sent (if email exists)' });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = req.user; // Set by auth middleware
  let data = { ...user };

  if (user.role === 'LAWYER') {
    const { data: lawyerRecord } = await supabaseAdmin
      .from('lawyers')
      .select('*')
      .eq('profile_id', user.id)
      .single();
      
    if (lawyerRecord) {
      data.lawyer = lawyerRecord;
    }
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
