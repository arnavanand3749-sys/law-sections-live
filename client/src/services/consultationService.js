import api from './api';

export const getConsultations = (params) => api.get('/consultations', { params });
export const createConsultation = (data) => api.post('/consultations', data);
export const updateConsultation = (id, data) => api.patch(`/consultations/${id}`, data);
