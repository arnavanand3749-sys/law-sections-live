-- Lawyer directory view (public-facing, verified only)
CREATE OR REPLACE VIEW lawyer_directory AS
SELECT
  l.id,
  p.full_name,
  p.email,
  l.city,
  l.state,
  l.specialization,
  l.practice_areas,
  l.experience_years,
  l.languages,
  l.consultation_fee,
  l.consultation_types,
  l.bio,
  l.education,
  l.office_details,
  l.profile_photo_url,
  l.identity_verified,
  l.enrollment_verified,
  l.profile_verified,
  l.professional_website,
  l.linkedin_profile,
  l.created_at,
  COALESCE(r.avg_rating, 0) AS avg_rating,
  COALESCE(r.review_count, 0) AS review_count
FROM lawyers l
JOIN profiles p ON l.profile_id = p.id
LEFT JOIN (
  SELECT
    lawyer_id,
    ROUND(AVG(rating)::numeric, 1) AS avg_rating,
    COUNT(*) AS review_count
  FROM lawyer_reviews
  WHERE is_hidden = FALSE
  GROUP BY lawyer_id
) r ON l.id = r.lawyer_id
WHERE l.verification_status = 'VERIFIED';

-- Admin dashboard stats view
CREATE OR REPLACE VIEW admin_dashboard_stats AS
SELECT
  (SELECT COUNT(*) FROM profiles) AS total_users,
  (SELECT COUNT(*) FROM profiles WHERE role = 'LAWYER') AS total_lawyers,
  (SELECT COUNT(*) FROM lawyers WHERE verification_status = 'PENDING') AS pending_applications,
  (SELECT COUNT(*) FROM lawyers WHERE verification_status = 'UNDER_REVIEW') AS under_review_applications,
  (SELECT COUNT(*) FROM lawyers WHERE verification_status = 'VERIFIED') AS verified_lawyers,
  (SELECT COUNT(*) FROM lawyers WHERE verification_status = 'REJECTED') AS rejected_applications,
  (SELECT COUNT(*) FROM lawyers WHERE verification_status = 'SUSPENDED') AS suspended_lawyers,
  (SELECT COUNT(*) FROM consultations) AS total_consultations,
  (SELECT COUNT(*) FROM consultations WHERE status = 'REQUESTED') AS pending_consultations,
  (SELECT COUNT(*) FROM consultations WHERE status = 'COMPLETED') AS completed_consultations,
  (SELECT COUNT(*) FROM lawyer_reviews) AS total_reviews;
