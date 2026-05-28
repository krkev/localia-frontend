/**
 * Search Service
 * Handle all search-related API calls to Laravel backend
 */

import client from '../client';
import ENDPOINTS from '../endpoints';

export interface SearchQuery {
  q: string;
  category?: string;
  limit?: number;
  offset?: number;
}

export interface SearchResult {
  id: string | number;
  name: string;
  description: string;
  category: string;
  location?: string;
  image?: string;
  rating?: number;
  reviews_count?: number;
}

const searchService = {
  /**
   * Perform a search
   * @param query - Search query object
   * @returns Promise with search results
   */
  search: async (query: SearchQuery) => {
    try {
      const response = await client.get(ENDPOINTS.SEARCH, {
        params: query,
      });
      return response.data;
    } catch (error) {
      console.error('Search error:', error);
      throw error;
    }
  },

  /**
   * Get catalogue items
   * @param params - Query parameters
   * @returns Promise with catalogue data
   */
  getCatalogue: async (params?: any) => {
    try {
      const response = await client.get(ENDPOINTS.CATALOGUE, {
        params,
      });
      return response.data;
    } catch (error) {
      console.error('Catalogue error:', error);
      throw error;
    }
  },

  /**
   * Get search results
   * @param searchQuery - Search query
   * @param category - Category filter
   * @returns Promise with search results
   */
  getSearchResults: async (searchQuery: string, category?: string) => {
    try {
      const response = await client.get(ENDPOINTS.SEARCH_RESULTS, {
        params: {
          q: searchQuery,
          category,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Search results error:', error);
      throw error;
    }
  },
};

export default searchService;
