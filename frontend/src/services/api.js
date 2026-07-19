import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach correct token automatically
// Admin routes (/admin/*, /auth/profile GET/PUT) prefer the JWT adminToken
// Citizen routes use the Firebase idToken
api.interceptors.request.use(
  (config) => {
    const adminToken = localStorage.getItem('adminToken');
    const firebaseToken = localStorage.getItem('token');

    const isAdminRoute =
      config.url?.includes('/admin/') ||
      config.url?.includes('/admin') ||
      config.url?.includes('/auth/profile');

    if (isAdminRoute && adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    } else if (firebaseToken) {
      config.headers.Authorization = `Bearer ${firebaseToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
