// @specs/1-frontend-phase-ii/spec.md - User authentication types
// Data model: https://specs/1-frontend-phase-ii/data-model.md

/**
 * User entity - represents an authenticated user
 */
export interface User {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * AuthToken - JWT token with metadata
 */
export interface AuthToken {
  token: string;
  expiresAt: string;
}

/**
 * Login request payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Login response payload
 */
export interface LoginResponse {
  user: User;
  token: AuthToken;
}

/**
 * Signup request payload
 */
export interface SignupRequest {
  email: string;
  password: string;
}

/**
 * Signup response payload
 */
export interface SignupResponse {
  user: User;
  token: AuthToken;
}

/**
 * Logout request/response
 */
export interface LogoutResponse {
  success: boolean;
  message: string;
}

/**
 * Auth context state
 */
export interface AuthState {
  user: User | null;
  token: AuthToken | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

/**
 * Auth context methods
 */
export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  clearError: () => void;
  checkAuth: () => Promise<void>;
}
