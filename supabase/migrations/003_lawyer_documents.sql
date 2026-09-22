-- Lawyer verification documents (PRIVATE - never publicly accessible)
CREATE TYPE document_type AS ENUM (
  'ENROLLMENT_CERTIFICATE', 'GOVERNMENT_ID', 'PHOTO', 'LLB_DEGREE', 'OTHER'
);

CREATE TYPE doc_verification_status AS ENUM (
  'PENDING', 'VERIFIED', 'REJECTED'
);

CREATE TABLE lawyer_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lawyer_id UUID NOT NULL REFERENCES lawyers(id) ON DELETE CASCADE,
  document_type document_type NOT NULL,
  storage_path TEXT NOT NULL,
  file_name TEXT,
  file_size INTEGER,
  mime_type TEXT,
  verification_status doc_verification_status DEFAULT 'PENDING',
  admin_notes TEXT,
  uploaded_at TIMESTAMPTZ DEFAULT now(),
  verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES profiles(id)
);

CREATE INDEX idx_lawyer_docs_lawyer ON lawyer_documents(lawyer_id);
CREATE INDEX idx_lawyer_docs_type ON lawyer_documents(document_type);
