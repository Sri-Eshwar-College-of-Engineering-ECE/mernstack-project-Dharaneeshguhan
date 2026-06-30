import axios from 'axios';
import * as mockBackend from './mockBackend';

const DISABLE_BACKEND = import.meta.env.VITE_DISABLE_BACKEND === 'true';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const createMockApi = () => ({
  get: (url) => mockBackend.get(url),
  post: (url, data) => mockBackend.post(url, data),
  put: (url, data) => mockBackend.put(url, data),
  interceptors: {
    request: { use: () => {} },
    response: { use: () => {} },
  },
  setAuthToken: () => {},
});

const api = DISABLE_BACKEND
  ? createMockApi()
  : axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

if (!DISABLE_BACKEND) {
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const refreshToken = localStorage.getItem('refreshToken');
          const res = await axios.post(
            `${API_URL}/auth/refresh`,
            refreshToken ? { refreshToken } : {},
            { withCredentials: true }
          );
          if (res.data.success) {
            localStorage.setItem('token', res.data.data.token);
            if (res.data.data.refreshToken) {
              localStorage.setItem('refreshToken', res.data.data.refreshToken);
            }
            originalRequest.headers['Authorization'] = `Bearer ${res.data.data.token}`;
            return api(originalRequest);
          }
        } catch (err) {
          localStorage.clear();
          window.location.href = '/login';
        }
      }
      return Promise.reject(error);
    }
  );
}

api.setAuthToken = (token) => {
  if (DISABLE_BACKEND) return;
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export default api;
