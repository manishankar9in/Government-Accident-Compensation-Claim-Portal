import api from './api';

export const notificationService = {
  getMyNotifications: async () => {
    const response = await api.get('/notifications/my-notifications');
    return response.data;
  },
  markAllAsRead: async () => {
    const response = await api.put('/notifications/mark-read');
    return response.data;
  },
  deleteNotification: async (id) => {
    const response = await api.delete(`/notifications/${id}`);
    return response.data;
  }
};
