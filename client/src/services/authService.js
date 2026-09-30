import api from './api';

export const loginUser = (email, password) => {
  return api.post('/auth/login', { email, password });
};

export const signupUser = (fullName, email, password) => {
  return api.post('/auth/signup', { fullName, email, password });
};

export const logoutUser = () => {
  return api.post('/auth/logout');
};

export const forgotPassword = (email) => {
  return api.post('/auth/forgot-password', { email });
};

export const getMe = () => {
  return api.get('/auth/me');
};

export const updateProfile = (data) => {
  return api.patch('/auth/me', data);
};
