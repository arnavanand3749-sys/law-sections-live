import crypto from 'crypto';
import { createClerkClient, verifyToken } from '@clerk/backend';
import { supabaseAdmin } from '../config/supabase.js';
import { env } from '../config/env.js';

const clerkClient = env.CLERK_SECRET_KEY
  ? createClerkClient({ secretKey: env.CLERK_SECRET_KEY })
  : null;

const toAppUser = (profile) => ({
  id: profile.id,
  authUserId: profile.auth_user_id,
  clerkUserId: profile.clerk_user_id,
  email: profile.email,
  fullName: profile.full_name,
  full_name: profile.full_name,
  phone: profile.phone,
  avatar_url: profile.avatar_url,
  role: profile.role
});

const clerkUserDetails = (user) => {
  const email = user.primaryEmailAddress?.emailAddress?.trim().toLowerCase();
  const phone = user.primaryPhoneNumber?.phoneNumber || null;
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ').trim()
    || user.username
    || email?.split('@')[0]
    || 'LawSections user';
  return { email, phone, fullName, avatarUrl: user.imageUrl || null };
};

const findOrCreateProfile = async (clerkUser) => {
  const { email, phone, fullName, avatarUrl } = clerkUserDetails(clerkUser);
  if (!email) return null;

  let { data: profile, error } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('clerk_user_id', clerkUser.id)
    .maybeSingle();
  if (error) throw error;
  if (profile) return toAppUser(profile);

  // A Clerk account with a verified matching email can safely take over the
  // existing app profile. The database role is deliberately retained.
  ({ data: profile, error } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('email', email)
    .maybeSingle());
  if (error) throw error;
  if (profile) {
    const { data: linked, error: linkError } = await supabaseAdmin
      .from('profiles')
      .update({ clerk_user_id: clerkUser.id })
      .eq('id', profile.id)
      .select('*')
      .single();
    if (linkError) throw linkError;
    return toAppUser(linked);
  }

  // The current schema requires an auth_user_id. Create an internal Supabase
  // shadow identity only for referential compatibility; it is never used for
  // frontend authentication or exposed to the user.
  const shadowPassword = crypto.randomBytes(32).toString('base64url');
  const { data: shadowResult, error: shadowError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password: shadowPassword,
    email_confirm: true,
    user_metadata: { full_name: fullName, clerk_user_id: clerkUser.id }
  });
  if (shadowError || !shadowResult.user) throw shadowError || new Error('Unable to initialize user identity');

  const { data: created, error: createError } = await supabaseAdmin
    .from('profiles')
    .insert({
      auth_user_id: shadowResult.user.id,
      clerk_user_id: clerkUser.id,
      full_name: fullName,
      email,
      phone,
      avatar_url: avatarUrl,
      role: 'USER'
    })
    .select('*')
    .single();
  if (createError) {
    await supabaseAdmin.auth.admin.deleteUser(shadowResult.user.id);
    throw createError;
  }
  return toAppUser(created);
};

export const getClerkAppUser = async (token) => {
  if (!clerkClient || !token) return null;
  try {
    const claims = await verifyToken(token, { secretKey: env.CLERK_SECRET_KEY });
    if (!claims?.sub) return null;
    const clerkUser = await clerkClient.users.getUser(claims.sub);
    return await findOrCreateProfile(clerkUser);
  } catch (error) {
    // Token failures are intentionally indistinguishable from missing tokens.
    // Do not leak Clerk verification details to an unauthenticated caller.
    console.warn('Clerk authentication rejected:', error.message);
    return null;
  }
};
