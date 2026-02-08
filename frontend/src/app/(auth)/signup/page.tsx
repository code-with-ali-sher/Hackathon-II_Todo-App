// Signup page - allows new users to create accounts
// Implements signup via backend API call

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { validateSignupForm, normalizeEmail } from '@/lib/validation';

interface SignupFormData {
  email: string;
  password: string;
  passwordConfirmation: string;
}

/**
 * Signup page - allows new users to create accounts
 * Route: /signup
 */
export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<SignupFormData>({
    email: '',
    password: '',
    passwordConfirmation: ''
  });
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
    const validation = validateSignupForm(
      formData.email,
      formData.password,
      formData.passwordConfirmation
    );

    if (!validation.valid) {
      setError(validation.message || 'Please fix the errors above');
      setLoading(false);
      return;
    }

    // Check if passwords match
    if (formData.password !== formData.passwordConfirmation) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      // Call backend signup API
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: normalizeEmail(formData.email),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || data.message || 'Signup failed. Please try again.');
      }

      // After successful signup, redirect user to /login
      router.push('/login?signup=success');
    } catch (err: any) {
      console.error('Signup error:', err);
      setError(err?.message || 'An unexpected error occurred during signup');
    } finally {
      setLoading(false);
    }
  };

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
              placeholder="Enter password (min 8 characters)"
              required
              containerClassName="mb-4"
              disabled={loading}
              autoComplete="new-password"
            />

            {/* Password confirmation field */}
            <Input
              name="passwordConfirmation"
              value={formData.passwordConfirmation}
              onChange={handleChange}
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              required
              containerClassName="mb-6"
              disabled={loading}
              autoComplete="new-password"
            />

            {/* Submit button */}
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              isLoading={loading}
              loadingText="Creating account..."
            >
              Create Account
            </Button>
          </form>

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
