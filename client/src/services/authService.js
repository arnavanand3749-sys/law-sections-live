import api from './api';

export const loginUser = (email, password) => {
  return api.post('/api/auth/login', { email, password });
};

export const signupUser = (fullName, email, password) => {
  return api.post('/api/auth/signup', { fullName, email, password });
};

export const logoutUser = () => {
  return api.post('/api/auth/logout');
};

export const forgotPassword = (email) => {
  return api.post('/api/auth/forgot-password', { email });
};

export const getMe = () => {
  return api.get('/api/auth/me');
};

export const updateProfile = (data) => {
  return api.patch('/api/auth/me', data);
};
