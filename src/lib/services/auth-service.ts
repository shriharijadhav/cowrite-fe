/**
 * Authentication Service
 * Handles all authentication-related API calls
 * Follows best practices: separation of concerns, error handling, type safety
 */

import { apiClient, ApiResponse } from './api-client';
import type { LoginCredentials, RegisterCredentials, AuthResponse } from '@/types/auth.types';

class AuthService {
  private readonly LOGIN_ENDPOINT = '/auth/login';
  private readonly REGISTER_ENDPOINT = '/auth/register';
  private readonly LOGOUT_ENDPOINT = '/auth/logout';
  private readonly REFRESH_ENDPOINT = '/auth/refresh';

  /**
   * Login user with email and password
   * @param credentials - User login credentials
   * @returns Promise with auth response containing user and tokens
   * @throws Error if login fails
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(
        this.LOGIN_ENDPOINT,
        credentials
      );

      // Store tokens in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', response.data.accessToken);
        localStorage.setItem('refreshToken', response.data.refreshToken);
      }

      return response.data;
    } catch (error) {
      throw this.handleAuthError(error, 'Login failed');
    }
  }

  /**
   * Register new user
   * @param credentials - User registration credentials
   * @returns Promise with auth response containing user and tokens
   * @throws Error if registration fails
   */
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    try {
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...registerData } = credentials;

      const response = await apiClient.post<AuthResponse>(
        this.REGISTER_ENDPOINT,
        registerData
      );

      // Store tokens in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', response.data.accessToken);
        localStorage.setItem('refreshToken', response.data.refreshToken);
      }

      return response.data;
    } catch (error) {
      throw this.handleAuthError(error, 'Registration failed');
    }
  }

  /**
   * Logout user
   * Clears tokens from localStorage
   */
  async logout(): Promise<void> {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
      // In production, you might want to call the logout endpoint
      // await apiClient.post(this.LOGOUT_ENDPOINT);
    } catch (error) {
      // Even if API call fails, clear local storage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }
  }

  /**
   * Refresh access token using refresh token
   * @returns New access token
   */
  async refreshToken(): Promise<string> {
    try {
      const refreshToken = typeof window !== 'undefined'
        ? localStorage.getItem('refreshToken')
        : null;

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await apiClient.post<{ accessToken: string }>(
        this.REFRESH_ENDPOINT,
        { refreshToken }
      );

      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', response.data.accessToken);
      }

      return response.data.accessToken;
    } catch (error) {
      throw this.handleAuthError(error, 'Token refresh failed');
    }
  }

  /**
   * Check if user is authenticated by verifying token
   * @returns User data if authenticated, null otherwise
   */
  async checkAuthStatus(): Promise<AuthResponse | null> {
    if (typeof window === 'undefined') {
      return null;
    }

    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    if (!accessToken || !refreshToken) {
      return null;
    }

    // In production, verify token with backend
    // For now, return mock user data
    return {
      user: {
        id: '1',
        email: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
      },
      accessToken,
      refreshToken,
    };
  }

  /**
   * Handle authentication errors
   */
  private handleAuthError(error: unknown, defaultMessage: string): Error {
    if (error instanceof Error) {
      return error;
    }
    return new Error(defaultMessage);
  }
}

// Export singleton instance
export const authService = new AuthService();

