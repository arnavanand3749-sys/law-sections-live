-- Lawyers table: stores lawyer-specific information
CREATE TYPE verification_status AS ENUM (
  'PENDING', 'UNDER_REVIEW', 'VERIFIED', 'REJECTED', 'SUSPENDED'
);

CREATE TABLE lawyers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  enrollment_number TEXT UNIQUE NOT NULL,
  specialization TEXT NOT NULL,
  practice_areas TEXT[] DEFAULT '{}',
  experience_years INTEGER NOT NULL CHECK (experience_years >= 0 AND experience_years <= 70),
  languages TEXT[] DEFAULT '{Hindi,English}',
  consultation_fee INTEGER DEFAULT 0 CHECK (consultation_fee >= 0),
  consultation_types TEXT[] DEFAULT '{In-Person,Phone,Video}',
  bio TEXT,
  education TEXT,
  office_details TEXT,
  professional_website TEXT,
  linkedin_profile TEXT,
  google_business TEXT,
  verification_status verification_status DEFAULT 'PENDING',
  identity_verified BOOLEAN DEFAULT FALSE,
  enrollment_verified BOOLEAN DEFAULT FALSE,
  profile_verified BOOLEAN DEFAULT FALSE,
  admin_notes TEXT,
  approved_by UUID REFERENCES profiles(id),
  approved_at TIMESTAMPTZ,
  rejected_reason TEXT,
  profile_photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_lawyers_status ON lawyers(verification_status);
CREATE INDEX idx_lawyers_city ON lawyers(city);
CREATE INDEX idx_lawyers_specialization ON lawyers(specialization);
CREATE INDEX idx_lawyers_profile ON lawyers(profile_id);
CREATE INDEX idx_lawyers_enrollment ON lawyers(enrollment_number);

CREATE TRIGGER set_lawyers_updated_at
  BEFORE UPDATE ON lawyers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
