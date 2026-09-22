-- Reviews for lawyers (only after completed consultations)
CREATE TABLE lawyer_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lawyer_id UUID NOT NULL REFERENCES lawyers(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  consultation_id UUID,  -- FK added after consultations table exists
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT CHECK (char_length(review_text) <= 1000),
  is_moderated BOOLEAN DEFAULT FALSE,
  is_hidden BOOLEAN DEFAULT FALSE,
  moderated_by UUID REFERENCES profiles(id),
  moderation_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_reviews_lawyer ON lawyer_reviews(lawyer_id);
CREATE INDEX idx_reviews_user ON lawyer_reviews(user_id);
CREATE INDEX idx_reviews_rating ON lawyer_reviews(rating);

CREATE TRIGGER set_reviews_updated_at
  BEFORE UPDATE ON lawyer_reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
