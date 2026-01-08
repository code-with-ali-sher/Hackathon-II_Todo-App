// @specs/1-frontend-phase-ii/spec.md - Login page
// User Story 2: User Login & Authentication
// Route group: (auth) for public routes

'use client';

import React from 'react';
import Link from 'next/link';
import { LoginForm } from '@/components/auth/LoginForm';

/**
 * Login page - allows users to authenticate
 * Route: /login
 */
export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Log In</h1>
          <p className="text-gray-600">Access your todo tasks</p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <LoginForm />

          {/* Link to signup */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Don't have an account?{' '}
              <Link href="/signup" className="text-primary-600 hover:text-primary-700 font-medium">
                Sign up here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>By logging in, you accept our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}
