// @specs/1-frontend-phase-ii/spec.md - Centralized API client
// Plan: https://specs/1-frontend-phase-ii/plan.md (API Integration Pattern)

import { ApiClientConfig, ApiError } from '@/types/api';

/**
 * Global auth state for token management
 * This will be enhanced when AuthContext is created
 */
let onUnauthorized: (() => void) | null = null;

/**
 * Get auth token from localStorage
 */
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

/**
 * Set auth token globally
 */
export const setAuthToken = (token: string | null) => {
  if (typeof window !== 'undefined' && token) {
    localStorage.setItem('auth_token', token);
  } else if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
};

/**
 * Register unauthorized callback (for 401 handling)
 */
export const setOnUnauthorizedCallback = (callback: () => void) => {
  onUnauthorized = callback;
};

/**
 * Parse JSON response safely
 */
const parseJSON = async (response: Response) => {
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
};

/**
 * Handle API errors
 */
const handleError = (status: number, data: any): ApiError => {
  // Parse different error formats
  const error = data?.error || data?.message || 'Unknown error';
  const details = data?.details || {};

  const apiError: ApiError = {
    status,
    code: error?.code || `HTTP_${status}`,
    message: typeof error === 'string' ? error : error?.message || 'Unknown error',
    details: typeof details === 'object' ? details : undefined,
  };

  return apiError;
};

/**
 * API Client
 */
class ApiClient {
  private baseUrl: string;
  private timeout: number;
  private retries: number;
  private retryDelay: number;

  constructor(config: ApiClientConfig) {
    this.baseUrl = config.baseUrl;
    this.timeout = config.timeout || 30000;
    this.retries = config.retries || 1;
    this.retryDelay = config.retryDelay || 1000;
  }

  /**
   * Create headers with JWT token
   */
  private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  /**
   * Fetch with timeout
   */
  private async fetchWithTimeout(
    url: string,
    options: RequestInit,
    attempt: number = 0
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);

      // Retry logic for network errors (not 4xx/5xx)
      if (attempt < this.retries && !(error instanceof TypeError)) {
        await new Promise((resolve) => setTimeout(resolve, this.retryDelay));
        return this.fetchWithTimeout(url, options, attempt + 1);
      }

      throw error;
    }
  }

  /**
   * Generic request method
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit & { headers?: Record<string, string> } = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = this.getHeaders(options.headers);

    const response = await this.fetchWithTimeout(url, {
      ...options,
      headers,
    });

    const data = await parseJSON(response);

    // Handle 401 Unauthorized - token expired or invalid
    if (response.status === 401) {
      if (onUnauthorized) {
        onUnauthorized();
      }
      const error = handleError(response.status, data);
      throw error;
    }

    // Handle other error status codes
    if (!response.ok) {
      const error = handleError(response.status, data);
      throw error;
    }

    // Success response
    return data;
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'GET',
      headers,
    });
  }

  /**
   * POST request
   */
  async post<T>(
    endpoint: string,
    body?: any,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * PUT request
   */
  async put<T>(
    endpoint: string,
    body?: any,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(
    endpoint: string,
    body?: any,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
      headers,
    });
  }
}

/**
 * Initialize and export API client
 */
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const apiClient = new ApiClient({
  baseUrl: apiUrl,
  timeout: 30000,
  retries: 1,
  retryDelay: 1000,
});

export default apiClient;
