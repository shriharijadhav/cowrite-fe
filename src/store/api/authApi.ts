/**
 * Auth API Slice
 * 
 * RTK Query endpoints for authentication:
 * - Sign up
 * - Sign in
 * - Logout
 * - Check auth status
 * 
 * All endpoints use centralized endpoint definitions from endpoints.ts
 */

import { baseApi } from './baseApi';
import { ENDPOINTS, API_CONFIG } from './endpoints';
import type { LoginCredentials, RegisterCredentials, AuthResponse, User } from '@/types/auth.types';

/**
 * Mock data generators
 */
const generateMockUser = (email: string, firstName: string, lastName?: string): User => {
  const fullName = lastName ? `${firstName} ${lastName}`.trim() : firstName;
  return {
    id: `user-${Date.now()}`,
    email,
    firstName,
    lastName: lastName || null,
    fullName,
  };
};

const generateMockTokens = () => ({
  accessToken: `mock-access-token-${Date.now()}`,
  refreshToken: `mock-refresh-token-${Date.now()}`,
});

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Sign up endpoint
     * POST /auth/register
     */
    signUp: builder.mutation<AuthResponse, RegisterCredentials>({
      ...(API_CONFIG.isMock
        ? {
            // Mock mode: Use queryFn for full control
            queryFn: async (credentials, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.auth.signUp;
              
              // Log request with detailed info
              console.group(`📝 [RTK Query] Sign Up Request - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.log('👤 First Name:', credentials.firstName);
              console.log('👤 Last Name:', credentials.lastName || '(not provided)');
              console.log('📧 Email:', credentials.email);
              console.log('🔑 Password:', credentials.password ? '••••••••' : '(empty)');
              console.log('📦 Full Payload:', { ...credentials, password: '••••••••', confirmPassword: '••••••••' });
              console.groupEnd();

              // Remove confirmPassword before sending
              const { confirmPassword, ...registerData } = credentials;

              // Mock response
              const mockUser = generateMockUser(
                registerData.email, 
                registerData.firstName, 
                registerData.lastName
              );
              const mockTokens = generateMockTokens();

              // Store tokens in localStorage
              if (typeof window !== 'undefined') {
                localStorage.setItem('accessToken', mockTokens.accessToken);
                localStorage.setItem('refreshToken', mockTokens.refreshToken);
              }

              const response: AuthResponse = {
                user: mockUser,
                ...mockTokens,
              };

              console.log('✅ Sign Up Response:', response);
              return { data: response };
            },
          }
        : {
            // Real API mode: Use query property
            query: (credentials) => {
              // Send full payload including confirmPassword for backend validation
              // Backend will validate and then strip confirmPassword in the service
              return {
                url: ENDPOINTS.auth.signUp,
                method: 'POST',
                body: credentials, // Include confirmPassword for validation
              };
            },
            // Transform response to match our AuthResponse type
            transformResponse: (response: any): AuthResponse => {
              // Backend returns { success: true, data: { user, accessToken, refreshToken } }
              const authData = response.data || response;
              
              // Store tokens in localStorage
              if (typeof window !== 'undefined' && authData.accessToken) {
                localStorage.setItem('accessToken', authData.accessToken);
                localStorage.setItem('refreshToken', authData.refreshToken);
              }
              return authData;
            },
          }),
      invalidatesTags: ['User'],
    }),

    /**
     * Sign in endpoint
     * POST /auth/login
     */
    signIn: builder.mutation<AuthResponse, LoginCredentials>({
      ...(API_CONFIG.isMock
        ? {
            // Mock mode: Use queryFn for full control
            queryFn: async (credentials, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.auth.signIn;
              
              // Log request with detailed info
              console.group(`🔐 [RTK Query] Sign In Request - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.log('📧 Email:', credentials.email);
              console.log('🔑 Password:', credentials.password ? '••••••••' : '(empty)');
              console.log('📦 Full Payload:', credentials);
              console.groupEnd();

              // Mock validation (in real app, this would be server-side)
              if (!credentials.email || !credentials.password) {
                return {
                  error: {
                    status: 400,
                    data: { message: 'Email and password are required' },
                  },
                };
              }

              // Mock response
              const mockUser = generateMockUser(credentials.email, 'John', 'Doe');
              const mockTokens = generateMockTokens();

              // Store tokens in localStorage
              if (typeof window !== 'undefined') {
                localStorage.setItem('accessToken', mockTokens.accessToken);
                localStorage.setItem('refreshToken', mockTokens.refreshToken);
              }

              const response: AuthResponse = {
                user: mockUser,
                ...mockTokens,
              };

              console.log('✅ Sign In Response:', response);
              return { data: response };
            },
          }
        : {
            // Real API mode: Use query property
            query: (credentials) => ({
              url: ENDPOINTS.auth.signIn,
              method: 'POST',
              body: credentials,
            }),
            // Transform response to match our AuthResponse type
            transformResponse: (response: any): AuthResponse => {
              // Backend returns { success: true, data: { user, accessToken, refreshToken } }
              const authData = response.data || response;
              
              // Store tokens in localStorage
              if (typeof window !== 'undefined' && authData.accessToken) {
                localStorage.setItem('accessToken', authData.accessToken);
                localStorage.setItem('refreshToken', authData.refreshToken);
              }
              return authData;
            },
          }),
      invalidatesTags: ['User'],
    }),

    /**
     * Logout endpoint
     * Note: This is a no-op mutation that just invalidates cache.
     * Actual logout logic (clearing localStorage, Redux state, redirect) 
     * should be handled in the component.
     * POST /auth/logout
     */
    logout: builder.mutation<{ success: boolean }, void>({
      queryFn: async (_args, _api, _extraOptions, baseQuery) => {
        const endpoint = ENDPOINTS.auth.logout;
        
        // Logout is handled entirely on the frontend
        // This mutation just exists to invalidate cache tags
        console.log(`🚪 [RTK Query] Logout - ${endpoint} - Cache invalidation only`);
        return { data: { success: true } };
      },
      invalidatesTags: ['User'],
    }),

    /**
     * Check auth status
     * GET /auth/me
     */
    checkAuthStatus: builder.query<AuthResponse | null, void>({
      ...(API_CONFIG.isMock
        ? {
            // Mock mode: Use queryFn for full control
            queryFn: async (_args, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.auth.checkAuthStatus;
              
              console.group(`🔍 [RTK Query] Check Auth Status - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.groupEnd();

              if (typeof window === 'undefined') {
                return { data: null };
              }

              const accessToken = localStorage.getItem('accessToken');
              const refreshToken = localStorage.getItem('refreshToken');

              if (!accessToken || !refreshToken) {
                console.log('❌ No tokens found');
                return { data: null };
              }

              // Mock: Return user data if tokens exist
              const mockUser: User = {
                id: '1',
                email: 'user@example.com',
                firstName: 'John',
                lastName: 'Doe',
                fullName: 'John Doe',
              };

              const response: AuthResponse = {
                user: mockUser,
                accessToken,
                refreshToken,
              };

              console.log('✅ Auth Status:', response);
              return { data: response };
            },
          }
        : {
            // Real API mode: Use query property
            query: () => ({
              url: ENDPOINTS.auth.checkAuthStatus,
              method: 'GET',
            }),
            // Transform response to match our AuthResponse type
            transformResponse: (response: any): AuthResponse | null => {
              // Backend returns { success: true, data: { user, accessToken, refreshToken } }
              if (!response || !response.data) return null;
              
              const authData = response.data;
              
              // Store tokens if they're in the response
              if (typeof window !== 'undefined' && authData.accessToken) {
                localStorage.setItem('accessToken', authData.accessToken);
                // Don't update refreshToken from /auth/me endpoint
              }
              return authData;
            },
          }),
      providesTags: ['User'],
    }),

    /**
     * Refresh token endpoint
     * POST /auth/refresh
     */
    refreshToken: builder.mutation<{ accessToken: string }, { refreshToken: string }>({
      query: (body) => ({
        url: ENDPOINTS.auth.refreshToken,
        method: 'POST',
        body,
      }),
      transformResponse: (response: any): { accessToken: string } => {
        // Backend returns { success: true, data: { accessToken } }
        const data = response.data || response;
        // Update access token in localStorage
        if (typeof window !== 'undefined' && data.accessToken) {
          localStorage.setItem('accessToken', data.accessToken);
        }
        return data;
      },
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useSignUpMutation,
  useSignInMutation,
  useLogoutMutation,
  useCheckAuthStatusQuery,
  useRefreshTokenMutation,
} = authApi;

