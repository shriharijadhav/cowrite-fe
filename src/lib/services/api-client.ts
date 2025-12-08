/**
 * API Client - Base HTTP client for making API requests
 * Follows best practices for error handling, request/response interceptors
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string = process.env.NEXT_PUBLIC_API_URL || '') {
    this.baseURL = baseURL;
  }

  /**
   * Simulates a network delay for realistic API calls
   */
  private async delay(ms: number = 1000): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Generic request method
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    // Simulate network delay
    await this.delay(800);

    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
    }

    try {
      // For now, simulate API response
      // In production, this would be: const response = await fetch(url, config);
      const mockResponse = await this.simulateRequest<T>(endpoint, options);

      return {
        data: mockResponse,
        status: 200,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Simulates API request for development
   */
  private async simulateRequest<T>(
    endpoint: string,
    options: RequestInit
  ): Promise<T> {
    // Simulate different endpoints
    if (endpoint.includes('/auth/login')) {
      const body = JSON.parse(options.body as string);
      
      // Simulate validation errors
      if (body.email === 'error@example.com') {
        throw new Error('Invalid credentials');
      }

      // Simulate successful login
      return {
        user: {
          id: '1',
          email: body.email,
          name: 'John Doe',
        },
        accessToken: `mock-access-token-${Date.now()}`,
        refreshToken: `mock-refresh-token-${Date.now()}`,
      } as T;
    }

    if (endpoint.includes('/auth/register')) {
      const body = JSON.parse(options.body as string);
      
      // Simulate validation errors
      if (body.email === 'exists@example.com') {
        throw new Error('Email already exists');
      }

      // Simulate successful registration
      const fullName = body.lastName 
        ? `${body.firstName} ${body.lastName}`.trim() 
        : body.firstName;
      return {
        user: {
          id: '1',
          email: body.email,
          firstName: body.firstName,
          lastName: body.lastName || null,
          fullName: fullName,
        },
        accessToken: `mock-access-token-${Date.now()}`,
        refreshToken: `mock-refresh-token-${Date.now()}`,
      } as T;
    }

    throw new Error('Unknown endpoint');
  }

  /**
   * Handles API errors
   */
  private handleError(error: unknown): ApiError {
    if (error instanceof Error) {
      return {
        message: error.message,
        status: 400,
      };
    }

    return {
      message: 'An unexpected error occurred',
      status: 500,
    };
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

