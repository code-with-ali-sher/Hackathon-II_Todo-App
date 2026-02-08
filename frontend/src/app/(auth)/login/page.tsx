// Login page - allows users to authenticate
// Implements login via backend API call

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { validateLoginForm, normalizeEmail } from '@/lib/validation';
import { useAuth } from '@/hooks/useAuth';

interface LoginFormData {
  email: string;
  password: string;
}

/**
 * Login page - allows users to authenticate
 * Route: /login
 */
export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth(); // Use the auth context for login
  const [formData, setFormData] = useState<LoginFormData>({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Client-side validation
    const validation = validateLoginForm(formData.email, formData.password);
    if (!validation.valid) {
      setError(validation.message || 'Please fix the errors above');
      setLoading(false);
      return;
    }

    try {
      // Call the login function from auth context
      await login(normalizeEmail(formData.email), formData.password);

      // Redirect to /tasks
      router.push('/tasks');
      router.refresh(); // Refresh to update UI based on auth state
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err?.message || 'An unexpected error occurred during login');
    } finally {
      setLoading(false);
    }
  };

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
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Form-level error */}
            {error && <ErrorMessage message={error} dismissible onDismiss={() => setError(null)} />}

            {/* Email field */}
            <Input
              name="email"
              value={formData.email}
              onChange={handleChange}
              label="Email"
              type="email"
              placeholder="Enter your email"
              required
              containerClassName="mb-4"
              disabled={loading}
              autoComplete="email"
            />

            {/* Password field */}
            <Input
              name="password"
              value={formData.password}
              onChange={handleChange}
              label="Password"
              type="password"
              placeholder="Enter your password"
              required
              containerClassName="mb-6"
              disabled={loading}
              autoComplete="current-password"
            />

            {/* Submit button */}
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              isLoading={loading}
              loadingText="Logging in..."
            >
              Log In
            </Button>
          </form>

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
