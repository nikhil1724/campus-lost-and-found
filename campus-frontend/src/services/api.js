import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
});

// request interceptor to attach token
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method, config.url, config.data);

    // Let the browser set multipart boundaries for FormData requests.
    if (config.data instanceof FormData && config.headers) {
      delete config.headers['Content-Type'];
    }

    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';

    console.error('Response error:', error.message, status, error.response?.data);

    // Centralized auth-expiry handling.
    // Only 401 should force logout/redirect. Keep 403 in-page so business-rule
    // errors (for example verification/authorization checks) can be shown to users.
    const isAuthEndpoint = requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');

    if (!isAuthEndpoint && status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Avoid loops if already on login page.
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
