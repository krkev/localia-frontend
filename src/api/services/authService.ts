/**
 * Authentication Service
 * Handle all authentication-related API calls to Laravel backend
 */

import client from '../client';
import ENDPOINTS from '../endpoints';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string | number;
    name: string;
    email: string;
  };
}

const authService = {
  /**
   * User login
   * @param credentials - Email and password
   * @returns Promise with auth token and user data
   */
  login: async (credentials: LoginRequest) => {
    try {
      const response = await client.post<AuthResponse>(ENDPOINTS.LOGIN, credentials);
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  /**
   * User registration
   * @param userData - User registration data
   * @returns Promise with auth token and user data
   */
  register: async (userData: RegisterRequest) => {
    try {
      const response = await client.post<AuthResponse>(ENDPOINTS.REGISTER, userData);
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  /**
   * User logout
   * @returns Promise
   */
  logout: async () => {
    try {
      await client.post(ENDPOINTS.LOGOUT);
      localStorage.removeItem('auth_token');
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem('auth_token');
      throw error;
    }
  },

  /**
   * Get current user profile
   * @returns Promise with user data
   */
  getProfile: async () => {
    try {
      const response = await client.get(ENDPOINTS.PROFILE);
      return response.data;
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  /**
   * Update user profile
   * @param profileData - Updated user data
   * @returns Promise with updated user
   */
  updateProfile: async (profileData: any) => {
    try {
      const response = await client.put(ENDPOINTS.UPDATE_PROFILE, profileData);
      return response.data;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  },

  /**
   * Check if user is authenticated
   * @returns boolean indicating if auth token exists
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('auth_token');
  },

  /**
   * Get stored auth token
   * @returns Auth token or null
   */
  getToken: () => {
    return localStorage.getItem('auth_token');
  },
};

export default authService;
