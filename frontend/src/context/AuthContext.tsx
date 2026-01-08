'use client';

// @specs/1-frontend-phase-ii/spec.md - Authentication context
// Data model: https://specs/1-frontend-phase-ii/data-model.md

import React, { createContext, useCallback, useEffect, useState } from 'react';
import { AuthContextType, AuthState, User, AuthToken } from '@/types/auth';
import { apiClient, setAuthToken, setOnUnauthorizedCallback } from '@/lib/api';
import { loginUser, signupUser, logoutUser } from '@/lib/auth';

/**
 * Create auth context
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Auth provider component
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,
  });

  /**
   * Store token in localStorage and global API client
   */
  const storeToken = useCallback((token: AuthToken) => {
    // Store in localStorage for persistence across page reloads
    localStorage.setItem('auth_token', token.token);
    localStorage.setItem('auth_expires', token.expiresAt);

    // Update global API client token
    setAuthToken(token.token);
  }, []);

  /**
   * Clear token from localStorage and API client
   */
  const clearToken = useCallback(() => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_expires');
    setAuthToken(null);
  }, []);

  /**
   * Check if token is expired
   */
  const isTokenExpired = useCallback((expiresAt: string): boolean => {
    return new Date(expiresAt) <= new Date();
  }, []);

  /**
   * Handle 401 Unauthorized - called by API client
   */
  const handleUnauthorized = useCallback(() => {
    setState((prev) => ({
      ...prev,
      user: null,
      token: null,
      isAuthenticated: false,
      error: 'Your session has expired. Please log in again.',
    }));
    clearToken();
  }, [clearToken]);

  /**
   * Initialize auth state from localStorage
   */
  useEffect(() => {
    const initAuth = () => {
      const storedToken = localStorage.getItem('auth_token');
      const storedExpires = localStorage.getItem('auth_expires');
      const storedUser = localStorage.getItem('auth_user');

      if (storedToken && storedExpires && storedUser) {
        if (isTokenExpired(storedExpires)) {
          // Token is expired
          clearToken();
          setState((prev) => ({
            ...prev,
            isLoading: false,
            error: 'Session expired. Please log in again.',
          }));
        } else {
          // Token is valid, restore auth state
          try {
            const user = JSON.parse(storedUser) as User;
            const token: AuthToken = {
              token: storedToken,
              expiresAt: storedExpires,
            };

            setAuthToken(storedToken);
            setState((prev) => ({
              ...prev,
              user,
              token,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            }));
          } catch (error) {
            clearToken();
            setState((prev) => ({
              ...prev,
              isLoading: false,
            }));
          }
        }
      } else {
        setState((prev) => ({
          ...prev,
          isLoading: false,
        }));
      }
    };

    initAuth();

    // Register unauthorized callback with API client
    setOnUnauthorizedCallback(handleUnauthorized);
  }, [clearToken, handleUnauthorized, isTokenExpired]);

  /**
   * Login function
   */
  const login = useCallback(
    async (email: string, password: string) => {
      setState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
      }));

      try {
        const { user, token } = await loginUser(email, password);

        storeToken(token);
        localStorage.setItem('auth_user', JSON.stringify(user));

        setState((prev) => ({
          ...prev,
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        }));
      } catch (error: any) {
        const errorMessage =
          error?.message ||
          (error?.status === 401 ? 'Invalid email or password' : 'Login failed');

        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: errorMessage,
        }));

        throw error;
      }
    },
    [storeToken]
  );

  /**
   * Signup function
   */
  const signup = useCallback(
    async (email: string, password: string) => {
      setState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
      }));

      try {
        const { user, token } = await signupUser(email, password);

        storeToken(token);
        localStorage.setItem('auth_user', JSON.stringify(user));

        setState((prev) => ({
          ...prev,
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        }));
      } catch (error: any) {
        const errorMessage = error?.message || 'Signup failed';

        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: errorMessage,
        }));

        throw error;
      }
    },
    [storeToken]
  );

  /**
   * Logout function
   */
  const logout = useCallback(async () => {
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      // Attempt to notify server of logout (optional)
      try {
        await logoutUser();
      } catch {
        // Ignore errors from logout endpoint
      }

      clearToken();
      localStorage.removeItem('auth_user');

      setState((prev) => ({
        ...prev,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      }));
    } catch (error: any) {
      const errorMessage = error?.message || 'Logout failed';

      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));

      throw error;
    }
  }, [clearToken]);

  /**
   * Check auth status (refresh from server)
   */
  const checkAuth = useCallback(async () => {
    // This would typically call an endpoint like /api/auth/me
    // to verify the token is still valid and refresh user data
    // For now, we just check local state
  }, []);

  /**
   * Clear error message
   */
  const clearError = useCallback(() => {
    setState((prev) => ({
      ...prev,
      error: null,
    }));
  }, []);

  const value: AuthContextType = {
    ...state,
    login,
    logout,
    signup,
    checkAuth,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
