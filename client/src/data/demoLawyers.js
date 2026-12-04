const demoLawyers = [
  {
    id: 'demo-aisha-mehra',
    isDemo: true,
    full_name: 'Adv. Aisha Mehra',
    profiles: { full_name: 'Adv. Aisha Mehra' },
    specialization: 'Criminal Law',
    experience_years: 12,
    city: 'New Delhi',
    state: 'Delhi',
    languages: ['English', 'Hindi'],
    consultation_types: ['In-Person', 'Video'],
    consultation_fee: 2500,
    practice_areas: ['Criminal Defence', 'Bail Matters', 'White Collar Crime'],
    education: 'LL.B., Faculty of Law, University of Delhi',
    office_details: 'Supreme Court vicinity, New Delhi',
    bio: 'A showcase profile for a criminal-law practitioner focused on clear advice and courtroom-ready preparation.',
    verification_status: 'VERIFIED',
    profile_verified: true,
    enrollment_verified: true,
    reviews: [{ id: 'aisha-1', rating: 5, review_text: 'Clear explanation and a thoughtful approach to the case.', created_at: '2026-10-12', profiles: { full_name: 'Demo Client' } }]
  },
  {
    id: 'demo-rohan-iyer',
    isDemo: true,
    full_name: 'Adv. Rohan Iyer',
    profiles: { full_name: 'Adv. Rohan Iyer' },
    specialization: 'Corporate Law',
    experience_years: 9,
    city: 'Bengaluru',
    state: 'Karnataka',
    languages: ['English', 'Kannada', 'Hindi'],
    consultation_types: ['Video', 'Phone'],
    consultation_fee: 3000,
    practice_areas: ['Startups', 'Contracts', 'Company Compliance'],
    education: 'B.A. LL.B. (Hons.), NLSIU Bengaluru',
    office_details: 'Indiranagar, Bengaluru',
    bio: 'A showcase profile for a corporate lawyer supporting early-stage companies and growing businesses.',
    verification_status: 'VERIFIED',
    profile_verified: true,
    enrollment_verified: true,
    reviews: [{ id: 'rohan-1', rating: 5, review_text: 'Practical, organised, and easy to understand.', created_at: '2026-09-18', profiles: { full_name: 'Demo Client' } }]
  },
  {
    id: 'demo-kavya-nair',
    isDemo: true,
    full_name: 'Adv. Kavya Nair',
    profiles: { full_name: 'Adv. Kavya Nair' },
    specialization: 'Family Law',
    experience_years: 8,
    city: 'Kochi',
    state: 'Kerala',
    languages: ['English', 'Malayalam', 'Hindi'],
    consultation_types: ['In-Person', 'Video', 'Phone'],
    consultation_fee: 1800,
    practice_areas: ['Family Settlements', 'Maintenance', 'Child Custody'],
    education: 'LL.B., Government Law College, Ernakulam',
    office_details: 'Marine Drive, Kochi',
    bio: 'A showcase profile for a family-law advocate with a calm, client-first approach to sensitive matters.',
    verification_status: 'VERIFIED',
    profile_verified: true,
    enrollment_verified: true,
    reviews: [{ id: 'kavya-1', rating: 5, review_text: 'Patient and respectful throughout the consultation.', created_at: '2026-08-04', profiles: { full_name: 'Demo Client' } }]
  },
  {
    id: 'demo-arjun-singh',
    isDemo: true,
    full_name: 'Adv. Arjun Singh',
    profiles: { full_name: 'Adv. Arjun Singh' },
    specialization: 'Property Law',
    experience_years: 15,
    city: 'Jaipur',
    state: 'Rajasthan',
    languages: ['English', 'Hindi'],
    consultation_types: ['In-Person', 'Phone'],
    consultation_fee: 2200,
    practice_areas: ['Property Due Diligence', 'Land Disputes', 'Registration'],
    education: 'LL.B., University of Rajasthan',
    office_details: 'C-Scheme, Jaipur',
    bio: 'A showcase profile for a property-law specialist helping clients understand documents, titles, and disputes.',
    verification_status: 'VERIFIED',
    profile_verified: true,
    enrollment_verified: true,
    reviews: [{ id: 'arjun-1', rating: 4, review_text: 'Helpful guidance through a complicated property document review.', created_at: '2026-07-21', profiles: { full_name: 'Demo Client' } }]
  },
  {
    id: 'demo-neha-kapoor',
    isDemo: true,
    full_name: 'Adv. Neha Kapoor',
    profiles: { full_name: 'Adv. Neha Kapoor' },
    specialization: 'Cyber Law',
    experience_years: 6,
    city: 'Mumbai',
    state: 'Maharashtra',
    languages: ['English', 'Hindi', 'Marathi'],
    consultation_types: ['Video', 'Phone'],
    consultation_fee: 2000,
    practice_areas: ['Online Fraud', 'Data Privacy', 'Cyber Complaints'],
    education: 'B.L.S. LL.B., Government Law College, Mumbai',
    office_details: 'Fort, Mumbai',
    bio: 'A showcase profile for a cyber-law advocate who helps people navigate online fraud and privacy concerns.',
    verification_status: 'VERIFIED',
    profile_verified: true,
    enrollment_verified: true,
    reviews: [{ id: 'neha-1', rating: 5, review_text: 'Explained the next steps for an online fraud report very clearly.', created_at: '2026-06-15', profiles: { full_name: 'Demo Client' } }]
  }
];

export const findDemoLawyer = (id) => demoLawyers.find((lawyer) => lawyer.id === id);

export const filterDemoLawyers = (filters = {}) => demoLawyers.filter((lawyer) => {
  const search = (filters.search || '').trim().toLowerCase();
  const matchesSearch = !search || [lawyer.full_name, lawyer.specialization, lawyer.city, ...lawyer.practice_areas]
    .join(' ')
    .toLowerCase()
    .includes(search);
  const matchesSpecialization = !filters.specialization || lawyer.specialization === filters.specialization;
  const matchesCity = !filters.city || lawyer.city.toLowerCase().includes(filters.city.toLowerCase());
  const matchesExperience = !filters.minExperience || lawyer.experience_years >= Number(filters.minExperience);
  const matchesFee = !filters.maxFee || lawyer.consultation_fee <= Number(filters.maxFee);

  return matchesSearch && matchesSpecialization && matchesCity && matchesExperience && matchesFee;
});

export default demoLawyers;
