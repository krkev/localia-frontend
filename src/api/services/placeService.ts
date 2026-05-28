/**
 * Place Service
 * Handle all place-related API calls to Laravel backend
 */

import client from '../client';
import ENDPOINTS from '../endpoints';

export interface Place {
  id: string | number;
  name: string;
  description: string;
  category: string;
  location: string;
  latitude?: number;
  longitude?: number;
  image?: string;
  images?: string[];
  rating?: number;
  reviews_count?: number;
  phone?: string;
  email?: string;
  website?: string;
  opening_hours?: string;
  price_range?: string;
}

const placeService = {
  /**
   * Get all places
   * @param limit - Number of places to fetch
   * @param offset - Pagination offset
   * @returns Promise with places list
   */
  getAllPlaces: async (limit: number = 10, offset: number = 0) => {
    try {
      const response = await client.get(ENDPOINTS.PLACES, {
        params: { limit, offset },
      });
      return response.data;
    } catch (error) {
      console.error('Get all places error:', error);
      throw error;
    }
  },

  /**
   * Get place details
   * @param id - Place ID
   * @returns Promise with place data
   */
  getPlace: async (id: string | number) => {
    try {
      const response = await client.get(ENDPOINTS.PLACE_DETAIL(id));
      return response.data;
    } catch (error) {
      console.error('Get place error:', error);
      throw error;
    }
  },

  /**
   * Get places by category
   * @param category - Category name
   * @param limit - Number of places to fetch
   * @returns Promise with places in category
   */
  getPlacesByCategory: async (category: string, limit: number = 10) => {
    try {
      const response = await client.get(ENDPOINTS.PLACES_BY_CATEGORY(category), {
        params: { limit },
      });
      return response.data;
    } catch (error) {
      console.error('Get places by category error:', error);
      throw error;
    }
  },

  /**
   * Create a new place (admin only)
   * @param placeData - Place information
   * @returns Promise with created place
   */
  createPlace: async (placeData: Partial<Place>) => {
    try {
      const response = await client.post(ENDPOINTS.PLACES, placeData);
      return response.data;
    } catch (error) {
      console.error('Create place error:', error);
      throw error;
    }
  },

  /**
   * Update a place (admin only)
   * @param id - Place ID
   * @param placeData - Updated place information
   * @returns Promise with updated place
   */
  updatePlace: async (id: string | number, placeData: Partial<Place>) => {
    try {
      const response = await client.put(ENDPOINTS.PLACE_DETAIL(id), placeData);
      return response.data;
    } catch (error) {
      console.error('Update place error:', error);
      throw error;
    }
  },

  /**
   * Delete a place (admin only)
   * @param id - Place ID
   * @returns Promise
   */
  deletePlace: async (id: string | number) => {
    try {
      const response = await client.delete(ENDPOINTS.PLACE_DETAIL(id));
      return response.data;
    } catch (error) {
      console.error('Delete place error:', error);
      throw error;
    }
  },
};

export default placeService;
