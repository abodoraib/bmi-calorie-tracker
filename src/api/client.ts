// src/api/client.ts
// HTTP client with interceptors for auth token management

import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// Vite exposes env vars via import.meta.env (process.env is not available in the browser).
// Defaults to a same-origin "/api" path so the Vite dev proxy (and any same-origin
// production deploy) works out of the box. Override with VITE_API_BASE_URL.
const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL ?? '/api';

const client: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach auth token
client.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle auth errors
client.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized - token expired or invalid
    if (error.response && error.response.status === 401) {
      // Clear auth state
      localStorage.removeItem('authToken');
      
      // Optionally redirect to login or show error
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default client;
