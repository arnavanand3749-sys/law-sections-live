export const getLawyers = async (params) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`/api/lawyers?${query}`);
  if (!res.ok) throw new Error('Failed to fetch lawyers');
  return res.json();
};

export const getLawyerById = async (id) => {
  const res = await fetch(`/api/lawyers/${id}`);
  if (!res.ok) throw new Error('Failed to fetch lawyer');
  return res.json();
};

export const registerLawyer = async (formData) => {
  const res = await fetch(`/api/lawyers/register`, {
    method: 'POST',
    body: formData,
    // Note: Don't set Content-Type header manually when using FormData
  });
  if (!res.ok) throw new Error('Failed to register lawyer');
  return res.json();
};

export const updateLawyer = async (id, data) => {
  const res = await fetch(`/api/lawyers/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update lawyer');
  return res.json();
};

export const uploadDocuments = async (id, formData) => {
  const res = await fetch(`/api/lawyers/${id}/documents`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Failed to upload documents');
  return res.json();
};

export const getLawyerReviews = async (id, params = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`/api/lawyers/${id}/reviews?${query}`);
  if (!res.ok) throw new Error('Failed to fetch reviews');
  return res.json();
};

export const createReview = async (id, data) => {
  const res = await fetch(`/api/lawyers/${id}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create review');
  return res.json();
};
