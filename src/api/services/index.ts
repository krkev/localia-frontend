/**
 * API Services
 * Export all API services for easy access
 */

export { default as searchService } from './searchService';
export { default as placeService } from './placeService';
export { default as authService } from './authService';
export { geminiService } from './geminiService';

// Export types
export type { SearchQuery, SearchResult } from './searchService';
export type { Place } from './placeService';
export type { LoginRequest, RegisterRequest, AuthResponse } from './authService';
export type { GeminiMessage, GeminiResponse } from './geminiService';
