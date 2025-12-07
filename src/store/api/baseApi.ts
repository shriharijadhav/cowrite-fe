/**
 * Base API Configuration
 * 
 * This file sets up the base RTK Query API with:
 * - Custom baseQuery with token interceptor
 * - Mock API responses (console.log + dummy data)
 * - Easy to switch to real backend by changing baseUrl
 */

import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { API_CONFIG } from './endpoints';

/**
 * Custom baseQuery with token interceptor
 * Automatically attaches access token to all requests
 */
const baseQuery = fetchBaseQuery({
  baseUrl: API_CONFIG.baseUrl,
  prepareHeaders: (headers, { getState }) => {
    // Get token from localStorage (or Redux state if you prefer)
    if (typeof window !== 'undefined') {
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
  baseQuery: API_CONFIG.isMock ? mockBaseQuery : baseQuery,
  tagTypes: ['User', 'Document', 'Documents'], // Define cache tags
  endpoints: () => ({}), // Endpoints will be injected by feature APIs
});

