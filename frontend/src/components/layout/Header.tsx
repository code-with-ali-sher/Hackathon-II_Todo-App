// @specs/1-frontend-phase-ii/spec.md - Header component
// User Story 3: FR-020 Logout functionality

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';

/**
 * Header component - displays user info and logout button
 * Used on protected pages (tasks dashboard)
 */
export const Header: React.FC = () => {
  const router = useRouter();
  const { user, logout, isLoading: isAuthLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      // Redirect to login
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoading(false);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo/Title */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Todo App</h1>
          </div>

          {/* User info and logout */}
          <div className="flex items-center gap-4">
            {user && (
              <div className="hidden sm:flex items-center">
                <p className="text-sm text-gray-600">
                  Welcome, <span className="font-medium text-gray-900">{user.email}</span>
                </p>
              </div>
            )}

            <Button
              onClick={handleLogout}
              variant="secondary"
              size="sm"
              isLoading={isLoading || isAuthLoading}
              loadingText="Logging out..."
              disabled={isLoading || isAuthLoading}
            >
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

Header.displayName = 'Header';
