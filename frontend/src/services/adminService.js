import api from './api';

export const adminService = {
  getAuditLogs: async () => {
    const response = await api.get('/admin/audit-logs');
    return response.data;
  },
  
  getAdminProfile: async () => {
    const response = await api.get('/admin/profile');
    return response.data;
  },

  updateSystemSettings: async (settings) => {
    const response = await api.patch('/admin/settings', settings);
    return response.data;
  }
};
