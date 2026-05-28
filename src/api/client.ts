/**
 * Axios Client Instance
 * Centralized axios instance for all API requests to Laravel backend
 */

import axios, { AxiosInstance, AxiosError, AxiosResponse } from 'axios';
import API_CONFIG from './config';

// Create axios instance
const client = axios.create({
   baseURL: 'http://127.0.0.1:8000/api', // ton backend Laravel
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor
client.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
client.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    // Handle global errors
    if (error.response?.status === 401) {
      // Clear token and redirect to login if needed
      localStorage.removeItem('auth_token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default client;
