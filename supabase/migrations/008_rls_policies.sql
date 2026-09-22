-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE lawyers ENABLE ROW LEVEL SECURITY;
ALTER TABLE lawyer_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE lawyer_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE lawyer_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PROFILES POLICIES
-- ============================================

-- Anyone can read basic profile info (for displaying names on reviews, etc.)
CREATE POLICY "profiles_select_own" ON profiles
  FOR SELECT USING (auth.uid() = auth_user_id);

-- Users can update only their own profile
CREATE POLICY "profiles_update_own" ON profiles
  FOR UPDATE USING (auth.uid() = auth_user_id)
  WITH CHECK (auth.uid() = auth_user_id);

-- Service role (backend) handles inserts
CREATE POLICY "profiles_insert_service" ON profiles
  FOR INSERT WITH CHECK (true);  -- Backend handles via service role

-- ============================================
-- LAWYERS POLICIES
-- ============================================

-- Public can view VERIFIED lawyers only
CREATE POLICY "lawyers_select_verified" ON lawyers
  FOR SELECT USING (verification_status = 'VERIFIED');

-- Lawyers can view their own record regardless of status
CREATE POLICY "lawyers_select_own" ON lawyers
  FOR SELECT USING (
    profile_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid())
  );

-- Lawyers can update their own record (limited fields enforced by backend)
CREATE POLICY "lawyers_update_own" ON lawyers
  FOR UPDATE USING (
    profile_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid())
  );

-- Service role handles inserts and admin updates
CREATE POLICY "lawyers_insert_service" ON lawyers
  FOR INSERT WITH CHECK (true);

-- ============================================
-- LAWYER_DOCUMENTS POLICIES (HIGHLY RESTRICTED)
-- ============================================

-- ONLY the owning lawyer can view their documents
CREATE POLICY "docs_select_own" ON lawyer_documents
  FOR SELECT USING (
    lawyer_id IN (
      SELECT l.id FROM lawyers l
      JOIN profiles p ON l.profile_id = p.id
      WHERE p.auth_user_id = auth.uid()
    )
  );

-- Lawyers can insert their own documents
CREATE POLICY "docs_insert_own" ON lawyer_documents
  FOR INSERT WITH CHECK (
    lawyer_id IN (
      SELECT l.id FROM lawyers l
      JOIN profiles p ON l.profile_id = p.id
      WHERE p.auth_user_id = auth.uid()
    )
  );

-- Admin access is via service role (bypasses RLS)
-- No public access policy - documents are NEVER publicly accessible

-- ============================================
-- LAWYER_REVIEWS POLICIES
-- ============================================

-- Public can read non-hidden reviews
CREATE POLICY "reviews_select_public" ON lawyer_reviews
  FOR SELECT USING (is_hidden = FALSE);

-- Authenticated users can insert reviews (backend validates consultation completion)
CREATE POLICY "reviews_insert_auth" ON lawyer_reviews
  FOR INSERT WITH CHECK (
    user_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid())
  );

-- Users can update their own reviews
CREATE POLICY "reviews_update_own" ON lawyer_reviews
  FOR UPDATE USING (
    user_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid())
  );

-- ============================================
-- CONSULTATIONS POLICIES
-- ============================================

-- Users can view their own consultations
CREATE POLICY "consultations_select_user" ON consultations
  FOR SELECT USING (
    user_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid())
  );

-- Lawyers can view consultations assigned to them
CREATE POLICY "consultations_select_lawyer" ON consultations
  FOR SELECT USING (
    lawyer_id IN (
      SELECT l.id FROM lawyers l
      JOIN profiles p ON l.profile_id = p.id
      WHERE p.auth_user_id = auth.uid()
    )
  );

-- Users can create consultations
CREATE POLICY "consultations_insert_user" ON consultations
  FOR INSERT WITH CHECK (
    user_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid())
  );

-- Both users and lawyers can update (status changes validated by backend)
CREATE POLICY "consultations_update_involved" ON consultations
  FOR UPDATE USING (
    user_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid())
    OR lawyer_id IN (
      SELECT l.id FROM lawyers l
      JOIN profiles p ON l.profile_id = p.id
      WHERE p.auth_user_id = auth.uid()
    )
  );

-- ============================================
-- LAWYER_AVAILABILITY POLICIES
-- ============================================

-- Public can read availability (for booking UI)
CREATE POLICY "availability_select_public" ON lawyer_availability
  FOR SELECT USING (true);

-- Lawyers can manage their own availability
CREATE POLICY "availability_insert_own" ON lawyer_availability
  FOR INSERT WITH CHECK (
    lawyer_id IN (
      SELECT l.id FROM lawyers l
      JOIN profiles p ON l.profile_id = p.id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "availability_update_own" ON lawyer_availability
  FOR UPDATE USING (
    lawyer_id IN (
      SELECT l.id FROM lawyers l
      JOIN profiles p ON l.profile_id = p.id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "availability_delete_own" ON lawyer_availability
  FOR DELETE USING (
    lawyer_id IN (
      SELECT l.id FROM lawyers l
      JOIN profiles p ON l.profile_id = p.id
      WHERE p.auth_user_id = auth.uid()
    )
  );

-- ============================================
-- ANALYTICS_EVENTS POLICIES
-- ============================================

-- Anyone can insert analytics events (tracked from frontend)
CREATE POLICY "analytics_insert_public" ON analytics_events
  FOR INSERT WITH CHECK (true);

-- Only admins can read analytics (via service role, bypasses RLS)
-- No SELECT policy for regular users
