-- Seed Data for Development
-- Note: In production, auth_user_id must reference real Supabase Auth users. 
-- Here we use placeholder UUIDs.

-- 1. Profiles
INSERT INTO profiles (id, auth_user_id, full_name, email, phone, role) VALUES
('b19d5c48-ecbe-4f4f-80d5-7140e4f8d68f', gen_random_uuid(), 'Admin User', 'admin@lawsections.com', '+919876543210', 'ADMIN'),
('4e27f065-9851-4e78-8ba9-035105a5a1f2', gen_random_uuid(), 'Rahul Sharma', 'rahul.lawyer@example.com', '+919988776655', 'LAWYER'),
('11b7dfaf-5290-4d40-9a4c-5f403980a312', gen_random_uuid(), 'Priya Patel', 'priya.lawyer@example.com', '+918877665544', 'LAWYER'),
('22c8e5b6-7b24-4f9e-a8f4-53c89b3846bc', gen_random_uuid(), 'Amit Kumar', 'amit.lawyer@example.com', '+917766554433', 'LAWYER'),
('8d1ef338-795a-4b68-b7eb-d1e9e7e2343a', gen_random_uuid(), 'Sneha Iyer', 'sneha.lawyer@example.com', '+916655443322', 'LAWYER'),
('9b7f5e33-728b-4f76-8e8f-7f5e8b3846bc', gen_random_uuid(), 'Client One', 'client1@example.com', '+915544332211', 'USER'),
('1a3b5c7d-9e1f-4b3a-b8d2-7c6d5e4f3a2b', gen_random_uuid(), 'Client Two', 'client2@example.com', '+914433221100', 'USER');

-- 2. Lawyers
INSERT INTO lawyers (id, profile_id, city, state, enrollment_number, specialization, practice_areas, experience_years, languages, consultation_fee, consultation_types, bio, verification_status, identity_verified, enrollment_verified, profile_verified) VALUES
('d28e7f12-3a4b-5c6d-7e8f-9a0b1c2d3e4f', '4e27f065-9851-4e78-8ba9-035105a5a1f2', 'Delhi', 'Delhi', 'D/1234/2010', 'Criminal Law', '{"Criminal Defense", "Bail Matters"}', 12, '{"Hindi", "English"}', 2000, '{"In-Person", "Video"}', 'Experienced criminal defense lawyer.', 'VERIFIED', TRUE, TRUE, TRUE),
('e39f8023-4b5c-6d7e-8f9a-0b1c2d3e4f5a', '11b7dfaf-5290-4d40-9a4c-5f403980a312', 'Mumbai', 'Maharashtra', 'MAH/5678/2015', 'Corporate Law', '{"Mergers & Acquisitions", "Contracts"}', 8, '{"Marathi", "English", "Hindi"}', 3000, '{"Video", "Phone"}', 'Corporate consultant for startups.', 'VERIFIED', TRUE, TRUE, TRUE),
('f4009134-5c6d-7e8f-9a0b-1c2d3e4f5a6b', '22c8e5b6-7b24-4f9e-a8f4-53c89b3846bc', 'Bangalore', 'Karnataka', 'KAR/9012/2018', 'Family Law', '{"Divorce", "Child Custody"}', 5, '{"Kannada", "English"}', 1500, '{"In-Person", "Phone"}', 'Compassionate family lawyer.', 'PENDING', FALSE, FALSE, FALSE),
('0511a245-6d7e-8f9a-0b1c-2d3e4f5a6b7c', '8d1ef338-795a-4b68-b7eb-d1e9e7e2343a', 'Chennai', 'Tamil Nadu', 'TN/3456/2005', 'Property Law', '{"Real Estate", "Land Disputes"}', 18, '{"Tamil", "English"}', 2500, '{"In-Person", "Video", "Phone"}', 'Expert in complex property matters.', 'REJECTED', TRUE, FALSE, FALSE);

-- 3. Lawyer Availability
INSERT INTO lawyer_availability (lawyer_id, day_of_week, start_time, end_time, is_available) VALUES
('d28e7f12-3a4b-5c6d-7e8f-9a0b1c2d3e4f', 1, '10:00:00', '18:00:00', TRUE),
('d28e7f12-3a4b-5c6d-7e8f-9a0b1c2d3e4f', 2, '10:00:00', '18:00:00', TRUE),
('e39f8023-4b5c-6d7e-8f9a-0b1c2d3e4f5a', 1, '11:00:00', '16:00:00', TRUE),
('e39f8023-4b5c-6d7e-8f9a-0b1c2d3e4f5a', 3, '11:00:00', '16:00:00', TRUE);

-- 4. Consultations
INSERT INTO consultations (id, lawyer_id, user_id, consultation_type, description, status, amount, payment_status, scheduled_at) VALUES
('a12b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d', 'd28e7f12-3a4b-5c6d-7e8f-9a0b1c2d3e4f', '9b7f5e33-728b-4f76-8e8f-7f5e8b3846bc', 'Video', 'Legal advice for tenant dispute.', 'COMPLETED', 2000, 'PAID', now() - interval '2 days'),
('b23c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e', 'e39f8023-4b5c-6d7e-8f9a-0b1c2d3e4f5a', '1a3b5c7d-9e1f-4b3a-b8d2-7c6d5e4f3a2b', 'Phone', 'Startup incorporation discussion.', 'REQUESTED', 3000, 'PENDING', now() + interval '3 days');

-- 5. Reviews
INSERT INTO lawyer_reviews (lawyer_id, user_id, consultation_id, rating, review_text) VALUES
('d28e7f12-3a4b-5c6d-7e8f-9a0b1c2d3e4f', '9b7f5e33-728b-4f76-8e8f-7f5e8b3846bc', 'a12b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d', 5, 'Very helpful and clear advice. Highly recommended.');

-- To promote a user to ADMIN, run:
-- UPDATE profiles SET role = 'ADMIN' WHERE email = 'your-admin@email.com';
