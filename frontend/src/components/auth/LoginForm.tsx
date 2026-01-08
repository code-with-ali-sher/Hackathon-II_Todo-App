// @specs/1-frontend-phase-ii/spec.md - Login form component
// User Story 2: User Login & Authentication

'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { useAuth } from '@/hooks/useAuth';
import { validateLoginForm, normalizeEmail } from '@/lib/validation';
import { useRouter, useSearchParams } from 'next/navigation';

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginFormProps {
  /**
   * Callback after successful login (before redirect)
   */
  onSuccess?: () => void;
}

/**
 * LoginForm component - enables users to authenticate
 * References: @specs/1-frontend-phase-ii/spec.md scenarios 1-7
 */
export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const signupSuccess = searchParams.get('signup') === 'success';

  const { login, isLoading, error: authError, clearError } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    mode: 'onBlur',
  });

  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    clearError();

    // Client-side validation
    const validation = validateLoginForm(data.email, data.password);
    if (!validation.valid) {
      setServerError('Please fix the errors above');
      return;
    }

    try {
      // Normalize email
      const normalizedEmail = normalizeEmail(data.email);

      // Call login
      await login(normalizedEmail, data.password);

      // Success callback
      onSuccess?.();

      // Redirect to tasks dashboard
      router.push('/tasks');
    } catch (error: any) {
      const message = error?.message || 'Login failed. Please try again.';

      if (error?.status === 401) {
        setServerError('Invalid email or password');
      } else if (error?.details?.email) {
        setServerError(error.details.email);
      } else {
        setServerError(message);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Success message from signup */}
      {signupSuccess && (
        <div className="p-4 rounded-lg bg-success-50 border border-success-200 text-success-800 text-sm">
          Account created successfully! Please log in with your credentials.
        </div>
      )}

      {/* Form-level error */}
      {(serverError || authError) && (
        <ErrorMessage message={serverError || authError} dismissible onDismiss={() => setServerError(null)} />
      )}

      {/* Email field */}
      <Input
        {...register('email', {
          required: 'Email is required',
          validate: (value) => {
            const trimmed = value.trim();
            if (!trimmed) return 'Email cannot be empty';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
              return 'Please enter a valid email address';
            }
            return true;
          },
        })}
        label="Email"
        type="email"
        placeholder="Enter your email"
        error={errors.email?.message}
        required
        containerClassName="mb-4"
        disabled={isLoading}
        autoComplete="email"
      />

      {/* Password field */}
      <Input
        {...register('password', {
          required: 'Password is required',
        })}
        label="Password"
        type="password"
        placeholder="Enter your password"
        error={errors.password?.message}
        required
        containerClassName="mb-6"
        disabled={isLoading}
        autoComplete="current-password"
      />

      {/* Submit button */}
      <Button
        type="submit"
        variant="primary"
        size="md"
        fullWidth
        isLoading={isLoading}
        loadingText="Logging in..."
      >
        Log In
      </Button>
    </form>
  );
};

LoginForm.displayName = 'LoginForm';
