import api from './api';

export const claimService = {
  createClaim: async (claimData) => {
    // Note: If claimData contains files, use FormData in the component and send it here
    const isFormData = claimData instanceof FormData;
    const response = await api.post('/claims/create', claimData, {
      headers: {
        'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
      },
    });
    return response.data;
  },
  getMyClaims: async () => {
    const response = await api.get('/claims/my-claims');
    return response.data;
  },
  getClaimById: async (id) => {
    const response = await api.get(`/claims/${id}`);
    return response.data;
  },
  getAllClaims: async () => {
    const response = await api.get('/admin/claims');
    return response.data;
  },
  trackClaim: async (id, phone) => {
    const response = await api.get(`/claims/track/${id}`, {
      params: { phone },
    });
    return response.data;
  },
  updateStatus: async (id, statusData) => {
    const response = await api.put(`/admin/claims/${id}/status`, statusData);
    return response.data;
  },
  updateClaimStatus: async (id, statusData) => {
    const response = await api.put(`/admin/claims/${id}/status`, statusData);
    return response.data;
  },
};
