/**
 * API Endpoints
 * Define all API endpoints for the Laravel backend
 */

export const ENDPOINTS = {
  // Search & Catalogue
  SEARCH: '/search',
  CATALOGUE: '/catalogue',
  SEARCH_RESULTS: '/search/results',

  // Places/Locations
  PLACES: '/places',
  PLACE_DETAIL: (id: string | number) => `/places/${id}`,
  PLACES_BY_CATEGORY: (category: string) => `/places/category/${category}`,

  // Categories
  CATEGORIES: '/categories',
  CATEGORY_DETAIL: (id: string | number) => `/categories/${id}`,

  // User & Authentication
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  PROFILE: '/auth/profile',
  UPDATE_PROFILE: '/auth/profile/update',

  // Reviews & Ratings
  REVIEWS: '/reviews',
  PLACE_REVIEWS: (placeId: string | number) => `/places/${placeId}/reviews`,
  CREATE_REVIEW: '/reviews/create',
  UPDATE_REVIEW: (id: string | number) => `/reviews/${id}`,
  DELETE_REVIEW: (id: string | number) => `/reviews/${id}`,

  // Favorites
  FAVORITES: '/favorites',
  ADD_FAVORITE: '/favorites/add',
  REMOVE_FAVORITE: (id: string | number) => `/favorites/${id}`,

  // Contact
  CONTACT: '/contact',
};

export default ENDPOINTS;
