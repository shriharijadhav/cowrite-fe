/**
 * Base API Configuration
 * 
 * This file sets up the base RTK Query API with:
 * - Custom baseQuery with token interceptor
 * - Mock API responses (console.log + dummy data)
 * - Easy to switch to real backend by changing baseUrl
 * - Centralized 401 error handling (auto-logout on token expiration)
 */

import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { API_CONFIG } from './endpoints';
import { clearAuth } from '../slices/authSlice';

/**
 * Helper function to handle 401 errors (token expired/invalid)
 * Clears all auth data and redirects to login page
 * This is called automatically when any API returns 401
 * 
 * This replicates the same behavior as clicking the logout button:
 * - Clears localStorage tokens
 * - Clears Redux auth state
 * - Redirects to login page
 */
function handleUnauthorized(api: any) {
  // Clear tokens from localStorage (same as logout)
  if (typeof window !== 'undefined') {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }
  
  // Clear Redux auth state (same as logout)
  api.dispatch(clearAuth());
  
  // Redirect to login page
  // Use window.location instead of Next.js router since we're in an interceptor
  // This ensures a full page reload which clears any cached state
  if (typeof window !== 'undefined') {
    // Only redirect if we're not already on a public route
    const currentPath = window.location.pathname;
    const publicRoutes = ['/login', '/register'];
    if (!publicRoutes.includes(currentPath)) {
      // Use replace to prevent back button from going to protected route
      window.location.replace('/login');
    }
  }
}

/**
 * Custom baseQuery with token interceptor
 * Automatically attaches access token to all requests (except public routes)
 */
const baseQueryWithAuth = async (args: string | FetchArgs, api: any, extraOptions: any) => {
  // Public routes that don't require authentication
  const publicRoutes = [
    '/auth/register',
    '/auth/login',
    '/auth/refresh',
    '/health',
  ];
  
  // Extract URL from args
  const url = typeof args === 'string' ? args : args.url;
  const fullUrl = url.startsWith('http') ? url : `${API_CONFIG.baseUrl}${url}`;
  
  // Check if this is a public route
  const isPublicRoute = publicRoutes.some(route => fullUrl.includes(route));
  
  // Create base query with conditional token attachment
  const baseQuery = fetchBaseQuery({
    baseUrl: API_CONFIG.baseUrl,
    prepareHeaders: (headers) => {
      // Only attach token for protected routes
      if (!isPublicRoute && typeof window !== 'undefined') {
        const token = localStorage.getItem('accessToken');
        if (token) {
          headers.set('authorization', `Bearer ${token}`);
        }
      }
      
      // Set content type
      headers.set('content-type', 'application/json');
      
      return headers;
    },
  });
  
  const result = await baseQuery(args, api, extraOptions);
  
  // Handle 401 Unauthorized errors (token expired/invalid)
  // Skip handling for public routes (login/register may legitimately return 401 for wrong credentials)
  if (result.error && result.error.status === 401 && !isPublicRoute) {
    // Check if error message indicates token expiration
    const errorData = result.error.data as any;
    const isTokenExpired = 
      errorData?.message?.toLowerCase().includes('token expired') ||
      errorData?.message?.toLowerCase().includes('token invalid') ||
      errorData?.message?.toLowerCase().includes('unauthorized') ||
      result.error.status === 401;
    
    if (isTokenExpired) {
      console.warn('🔒 [API] Token expired or invalid. Logging out user...');
      
      // Handle logout (clear auth, redirect)
      handleUnauthorized(api);
      
      // Return a more user-friendly error
      return {
        error: {
          status: 401,
          data: {
            message: 'Your session has expired. Please log in again.',
            code: 'TOKEN_EXPIRED',
          },
        },
      };
    }
  }
  
  // Transform error responses to ensure consistent format
  if (result.error) {
    // Backend returns { success: false, message: "..." }
    // RTK Query wraps it in { status, data: { success: false, message: "..." } }
    if (result.error.data && typeof result.error.data === 'object') {
      const errorData = result.error.data as any;
      // Ensure message is always accessible at error.data.message
      if (errorData.message) {
        result.error.data = {
          ...errorData,
          message: errorData.message,
        };
      }
    } else if (typeof result.error.data === 'string') {
      // If data is a string, wrap it in an object with message
      result.error.data = {
        message: result.error.data,
      };
    }
  }
  
  return result;
};

/**
 * Mock API interceptor
 * Logs requests and returns mock data
 * 
 * Note: Individual API slices use queryFn instead of query
 * to have full control over mock responses
 */
const mockBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  // Parse the request
  const url = typeof args === 'string' ? args : args.url;
  const method = typeof args === 'string' ? 'GET' : (args.method || 'GET');
  const body = typeof args === 'string' ? undefined : args.body;
  const params = typeof args === 'string' ? undefined : args.params;

  // Log the request
  console.group(`🔵 [MOCK API] ${method} ${url}`);
  if (body) {
    console.log('📤 Request Body:', body);
  }
  if (params) {
    console.log('📋 Query Params:', params);
  }
  console.groupEnd();

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));

  // Note: This baseQuery is only used as fallback
  // Individual endpoints use queryFn for full control
  return { data: null };
};

/**
 * Base API with automatic token attachment
 * 
 * Usage:
 * - Import this in your API slices
 * - Use injectEndpoints to add endpoints
 * - All requests automatically include auth token
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: API_CONFIG.isMock ? mockBaseQuery : baseQueryWithAuth,
  tagTypes: ['User', 'Document', 'Documents', 'Trash'], // Define cache tags
  endpoints: () => ({}), // Endpoints will be injected by feature APIs
});

