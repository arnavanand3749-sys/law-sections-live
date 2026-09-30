import api from './api';

export const getLawyers = async (params) => {
  const response = await api.get('/lawyers', { params });
  return response.data;
};

export const getLawyerById = async (id) => {
  const response = await api.get(`/lawyers/${id}`);
  return response.data;
};

export const registerLawyer = async (formData) => {
  const response = await api.post('/lawyers/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const updateLawyer = async (id, data) => {
  const response = await api.patch(`/lawyers/${id}`, data);
  return response.data;
};

export const uploadDocuments = async (id, formData) => {
  const response = await api.post(`/lawyers/${id}/documents`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const getLawyerReviews = async (id, params = {}) => {
  const response = await api.get(`/lawyers/${id}/reviews`, { params });
  return response.data;
};

export const createReview = async (id, data) => {
  const response = await api.post(`/lawyers/${id}/reviews`, data);
  return response.data;
};
