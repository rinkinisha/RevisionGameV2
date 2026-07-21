/**
 * api/axios.js – Configured Axios instance for Revision OS
 * Auto-attaches JWT token and handles 401 responses.
 */

import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request Interceptor: Attach JWT token ─────────────────────────────────────
API.interceptors.request.use(
  (config) => {
    const userData = localStorage.getItem('revision_os_user');
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        if (parsed && parsed.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch (err) {
        console.error('Error parsing user data from localStorage:', err);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor: Handle 401 Unauthorized ─────────────────────────────
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect to login if it is a 401 error and NOT a login/signup request
    if (
      error.response?.status === 401 &&
      !error.config?.url?.includes('/auth/login') &&
      !error.config?.url?.includes('/auth/signup')
    ) {
      // Token expired or invalid – clear storage and redirect to login
      localStorage.removeItem('revision_os_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
