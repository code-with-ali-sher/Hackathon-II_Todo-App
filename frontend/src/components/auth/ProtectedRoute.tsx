// @specs/1-frontend-phase-ii/spec.md - Protected route component
// User Story 2: FR-011 Protected routes require authentication

'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute wrapper - redirects unauthenticated users to /login
 * Usage: Wrap page content in ProtectedRoute to enforce authentication
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    // If not loading and not authenticated, redirect to login
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" message="Loading..." />
      </div>
    );
  }

  // Show children only if authenticated
  if (isAuthenticated && user) {
    return <>{children}</>;
  }

  // Not authenticated and not loading - don't show anything (redirecting)
  return null;
};

ProtectedRoute.displayName = 'ProtectedRoute';
