-- Lawyer weekly availability schedule
CREATE TABLE lawyer_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lawyer_id UUID NOT NULL REFERENCES lawyers(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  CONSTRAINT valid_time_range CHECK (start_time < end_time),
  CONSTRAINT unique_lawyer_day UNIQUE (lawyer_id, day_of_week)
);

CREATE INDEX idx_availability_lawyer ON lawyer_availability(lawyer_id);
CREATE INDEX idx_availability_day ON lawyer_availability(day_of_week);
