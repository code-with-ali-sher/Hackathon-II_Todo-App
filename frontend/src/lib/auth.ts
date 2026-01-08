// @specs/1-frontend-phase-ii/spec.md - Auth API functions
// Contracts: https://specs/1-frontend-phase-ii/contracts/auth-endpoints.md

import { apiClient } from '@/lib/api';
import { User, AuthToken, LoginRequest, SignupRequest } from '@/types/auth';
import { normalizeEmail } from '@/lib/validation';

/**
 * Sign up a new user
 * POST /api/auth/signup
 * Request: { email, password }
 * Response: { user, token }
 *
 * Errors:
 * - 400: Email already exists, invalid format, or weak password
 * - 500: Server error
 */
export const signupUser = async (email: string, password: string): Promise<{ user: User; token: AuthToken }> => {
  const normalizedEmail = normalizeEmail(email);

  const response = await apiClient.post<{ user: User; token: AuthToken }>('/api/auth/signup', {
    email: normalizedEmail,
    password,
  });

  return response;
};

/**
 * Log in an existing user
 * POST /api/auth/login
 * Request: { email, password }
 * Response: { user, token }
 *
 * Errors:
 * - 401: Invalid email or password
 * - 400: Validation error
 * - 500: Server error
 */
export const loginUser = async (email: string, password: string): Promise<{ user: User; token: AuthToken }> => {
  const normalizedEmail = normalizeEmail(email);

  const response = await apiClient.post<{ user: User; token: AuthToken }>('/api/auth/login', {
    email: normalizedEmail,
    password,
  });

  return response;
};

/**
 * Log out the current user
 * POST /api/auth/logout
 * Request: {}
 * Response: { success, message }
 *
 * Note: Logout primarily works client-side (clearing token)
 * This endpoint allows server to cleanup sessions if needed
 */
export const logoutUser = async (): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; message: string }>('/api/auth/logout', {});
    return response;
  } catch (error) {
    // Logout should not fail even if endpoint errors
    // Client-side logout will still occur
    console.warn('Logout endpoint error:', error);
    return { success: true, message: 'Logged out' };
  }
};

/**
 * Verify current session (optional)
 * GET /api/auth/me
 * Response: { user }
 *
 * Used to check if token is still valid and refresh user data
 */
export const getCurrentUser = async (): Promise<{ user: User }> => {
  const response = await apiClient.get<{ user: User }>('/api/auth/me');
  return response;
};
