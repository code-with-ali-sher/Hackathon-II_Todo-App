// Auth API functions for backend API integration
// Updated to work with backend API instead of Better Auth client

import { User, AuthToken } from '@/types/auth';
import { normalizeEmail } from '@/lib/validation';

/**
 * Sign up a new user with backend API
 * This function should ONLY create the user account
 * It should NOT handle tokens or sessions
 */
export const signupUser = async (email: string, password: string): Promise<{ user: User; token: AuthToken } | { error: string }> => {
  try {
    const normalizedEmail = normalizeEmail(email);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: normalizedEmail,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Signup failed');
    }

    // Return a mock response to maintain compatibility with existing code
    // In the new flow, signup won't return tokens
    return {
      user: { id: '', email: normalizedEmail, createdAt: '', updatedAt: '' },
      token: { token: '', expiresAt: '' }
    };
  } catch (error: any) {
    return { error: error.message || 'Signup failed' };
  }
};

/**
 * Log in an existing user with backend API
 * This function should handle the full login flow including token
 */
export const loginUser = async (email: string, password: string): Promise<{ user: User; token: AuthToken }> => {
  try {
    const normalizedEmail = normalizeEmail(email);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: normalizedEmail,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    // Extract token from response
    const token = data.token;
    if (!token) {
      throw new Error('No token received from authentication');
    }

    // Return user and token info
    return {
      user: { 
        id: data.user?.id || '', 
        email: data.user?.email || normalizedEmail, 
        createdAt: data.user?.createdAt || new Date().toISOString(), 
        updatedAt: data.user?.updatedAt || new Date().toISOString() 
      },
      token: { 
        token, 
        expiresAt: data.tokenExpiresAt || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours from now
      }
    };
  } catch (error: any) {
    throw new Error(error.message || 'Login failed');
  }
};

/**
 * Log out the current user
 */
export const logoutUser = async (): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Logout failed');
    }

    return { success: true, message: data.message || 'Logged out successfully' };
  } catch (error) {
    // Logout should not fail even if endpoint errors
    // Client-side logout will still occur
    console.warn('Logout endpoint error:', error);
    return { success: true, message: 'Logged out' };
  }
};

/**
 * Verify current session (optional)
 */
export const getCurrentUser = async (): Promise<{ user: User }> => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to get user session');
    }

    return {
      user: {
        id: data.user?.id || '',
        email: data.user?.email || '',
        createdAt: data.user?.createdAt || '',
        updatedAt: data.user?.updatedAt || ''
      }
    };
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get user session');
  }
};
