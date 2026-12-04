import api from './api';

export const getDashboard = async () => {
  const response = await api.get('/admin/dashboard');
  return response.data.data;
};

export const getAdminLawyers = async (params) => {
  const response = await api.get('/admin/lawyers', { params });
  return response.data.data;
};

export const createAdminLawyer = async (data) => {
  const response = await api.post('/admin/lawyers', data);
  return response.data.data;
};

export const getAdminLawyerDetail = async (id) => {
  const response = await api.get(`/admin/lawyers/${id}`);
  return response.data.data;
};

export const verifyLawyer = async (id, data) => {
  const response = await api.patch(`/admin/lawyers/${id}/verify`, data);
  return response.data.data;
};

export const approveLawyer = async (id) => {
  const response = await api.patch(`/admin/lawyers/${id}/approve`);
  return response.data.data;
};

export const rejectLawyer = async (id, reason) => {
  const response = await api.patch(`/admin/lawyers/${id}/reject`, { reason });
  return response.data.data;
};

export const suspendLawyer = async (id, reason) => {
  const response = await api.patch(`/admin/lawyers/${id}/suspend`, { reason });
  return response.data.data;
};

export const archiveLawyer = async (id, reason) => {
  const response = await api.patch(`/admin/lawyers/${id}/archive`, { reason });
  return response.data.data;
};

export const getDocumentUrl = async (lawyerId, docId) => {
  const response = await api.get(`/admin/lawyers/${lawyerId}/documents/${docId}/url`);
  return response.data.data.url;
};
