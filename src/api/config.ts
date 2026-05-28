/**
 * API Configuration
 * Configure the base URL and other settings for the Laravel backend API
 */

export const API_CONFIG = {
  // Change this to your Laravel backend URL
  BASE_URL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  TIMEOUT: 10000,
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

export default API_CONFIG;
