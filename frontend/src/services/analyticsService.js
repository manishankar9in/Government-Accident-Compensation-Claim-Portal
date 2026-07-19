import api from './api';

export const analyticsService = {
  getStats: async (params) => {
    const response = await api.get('/admin/dashboard-stats', { params });
    return response.data;
  },
  getAuditLogs: async () => {
    const response = await api.get('/admin/audit-logs');
    return response.data;
  },
};
