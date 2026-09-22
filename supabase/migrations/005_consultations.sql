-- Consultation bookings between users and lawyers
CREATE TYPE consultation_status AS ENUM (
  'REQUESTED', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'REJECTED'
);

CREATE TYPE payment_status AS ENUM (
  'PENDING', 'PAID', 'REFUNDED', 'WAIVED'
);

CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lawyer_id UUID NOT NULL REFERENCES lawyers(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  consultation_type TEXT NOT NULL DEFAULT 'In-Person',
  description TEXT CHECK (char_length(description) <= 2000),
  scheduled_at TIMESTAMPTZ,
  status consultation_status DEFAULT 'REQUESTED',
  amount INTEGER DEFAULT 0 CHECK (amount >= 0),
  payment_status payment_status DEFAULT 'PENDING',
  lawyer_notes TEXT,
  user_phone TEXT,
  user_email TEXT,
  cancelled_by UUID REFERENCES profiles(id),
  cancelled_reason TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_consultations_lawyer ON consultations(lawyer_id);
CREATE INDEX idx_consultations_user ON consultations(user_id);
CREATE INDEX idx_consultations_status ON consultations(status);
CREATE INDEX idx_consultations_scheduled ON consultations(scheduled_at);

-- Now add the FK from reviews to consultations
ALTER TABLE lawyer_reviews
  ADD CONSTRAINT fk_review_consultation
  FOREIGN KEY (consultation_id) REFERENCES consultations(id) ON DELETE SET NULL;

-- Ensure one review per consultation
CREATE UNIQUE INDEX idx_reviews_consultation ON lawyer_reviews(consultation_id) WHERE consultation_id IS NOT NULL;

CREATE TRIGGER set_consultations_updated_at
  BEFORE UPDATE ON consultations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
