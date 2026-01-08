// @specs/1-frontend-phase-ii/spec.md - Signup page
// User Story 1: User Registration
// Route group: (auth) for public routes

'use client';

import React from 'react';
import Link from 'next/link';
import { SignupForm } from '@/components/auth/SignupForm';

/**
 * Signup page - allows new users to create accounts
 * Route: /signup
 */
export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-600">Sign up to get started with your todo app</p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <SignupForm />

          {/* Link to login */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                Log in here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>By signing up, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}
