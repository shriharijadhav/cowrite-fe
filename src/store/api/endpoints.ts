/**
 * API Endpoints Configuration
 * 
 * Centralized endpoint definitions for all API routes.
 * When backend is ready, simply update the URLs here.
 * 
 * Benefits:
 * - Single source of truth for all endpoints
 * - Easy to update when backend URLs change
 * - Type-safe endpoint references
 * - Better maintainability
 */

/**
 * Base API configuration
 */
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  isMock: false, // Using real backend API
} as const;

/**
 * API Endpoints
 * 
 * All endpoints are defined here for easy maintenance.
 * When switching to real backend, update these URLs.
 */
export const ENDPOINTS = {
  // Authentication endpoints
  auth: {
    signUp: '/auth/register',
    signIn: '/auth/login',
    logout: '/auth/logout',
    checkAuthStatus: '/auth/me',
    refreshToken: '/auth/refresh',
  },

  // Document endpoints
  documents: {
    list: '/documents',
    create: '/documents',
    getById: (id: string) => `/documents/${id}`,
    update: (id: string) => `/documents/${id}`,
    share: (id: string) => `/documents/${id}/share`,
    delete: (id: string) => `/documents/${id}`,
    trash: '/documents/trash',
    restore: (id: string) => `/documents/${id}/restore`,
    permanentDelete: (id: string) => `/documents/${id}/permanent`,
  },

  // User endpoints (for future use)
  users: {
    profile: '/users/profile',
    updateProfile: '/users/profile',
    changePassword: '/users/change-password',
  },
} as const;

/**
 * Helper function to build full URL
 * Useful when you need the complete URL for external tools or debugging
 */
export const buildUrl = (endpoint: string): string => {
  return `${API_CONFIG.baseUrl}${endpoint}`;
};

/**
 * Type-safe endpoint getter
 * Ensures endpoints are accessed correctly
 */
export type EndpointPath = 
  | typeof ENDPOINTS.auth[keyof typeof ENDPOINTS.auth]
  | typeof ENDPOINTS.documents.list
  | typeof ENDPOINTS.documents.create
  | ReturnType<typeof ENDPOINTS.documents.getById>
  | ReturnType<typeof ENDPOINTS.documents.update>
  | ReturnType<typeof ENDPOINTS.documents.delete>;

