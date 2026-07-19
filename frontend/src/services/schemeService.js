import api from './api';

export const schemeService = {
  getAllSchemes: async () => {
    const response = await api.get('/schemes/all');
    return response.data;
  },
  getSchemeById: async (id) => {
    const response = await api.get(`/schemes/${id}`);
    return response.data;
  },
  createScheme: async (schemeData) => {
    const response = await api.post('/admin/schemes', schemeData);
    return response.data;
  },
  updateScheme: async (id, schemeData) => {
    const response = await api.put(`/admin/schemes/${id}`, schemeData);
    return response.data;
  },
  deleteScheme: async (id) => {
    const response = await api.delete(`/admin/schemes/${id}`);
    return response.data;
  },
};
