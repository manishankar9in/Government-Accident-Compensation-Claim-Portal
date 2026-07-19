import api from './api';

export const authService = {
  syncProfile: async (payload) => {
    const response = await api.post('/auth/sync', payload);
    return response.data;
  },
  getUserByUid: async (uid) => {
    const response = await api.get(`/auth/${uid}`);
    return response.data;
  },
  adminLogin: async (credentials) => {
    const response = await api.post('/auth/admin-login', credentials);
    return response.data;
  },
  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile', profileData);
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
  getAllUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  }
};
