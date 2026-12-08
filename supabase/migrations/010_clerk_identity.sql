-- Clerk is introduced gradually. Existing Supabase-authenticated profiles keep
-- their UUID identity; new Clerk sessions are linked to that same profile row.
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS clerk_user_id TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_clerk_user_id
  ON profiles (clerk_user_id)
  WHERE clerk_user_id IS NOT NULL;
