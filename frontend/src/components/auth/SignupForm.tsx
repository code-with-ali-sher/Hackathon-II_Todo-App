// @specs/1-frontend-phase-ii/spec.md - Signup form component
// User Story 1: User Registration

'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { useAuth } from '@/hooks/useAuth';
import { validateSignupForm, normalizeEmail } from '@/lib/validation';
import { useRouter } from 'next/navigation';

interface SignupFormData {
  email: string;
  password: string;
  passwordConfirmation: string;
}

interface SignupFormProps {
  /**
   * Callback after successful signup (before redirect)
   */
  onSuccess?: () => void;
}

/**
 * SignupForm component - enables users to create new accounts
 * References: @specs/1-frontend-phase-ii/spec.md scenarios 1-6
 */
export const SignupForm: React.FC<SignupFormProps> = ({ onSuccess }) => {
  const router = useRouter();
  const { signup, isLoading, error: authError, clearError } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<SignupFormData>({
    mode: 'onBlur',
  });

  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: SignupFormData) => {
    setServerError(null);
    clearError();

    // Client-side validation
    const validation = validateSignupForm(data.email, data.password, data.passwordConfirmation);
    if (!validation.valid) {
      setServerError('Please fix the errors above');
      return;
    }

    try {
      // Normalize email
      const normalizedEmail = normalizeEmail(data.email);

      // Call signup
      await signup(normalizedEmail, data.password);

      // Success callback
      onSuccess?.();

      // Redirect to login with success message
      router.push('/login?signup=success');
    } catch (error: any) {
      const message = error?.message || 'Signup failed. Please try again.';

      // Check for specific error codes from backend
      if (error?.code === 'EMAIL_ALREADY_EXISTS') {
        setServerError('Email already registered. Please log in or use a different email.');
      } else if (error?.details?.email) {
        setServerError(error.details.email);
      } else {
        setServerError(message);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
          minLength: {
            value: 8,
            message: 'Password must be at least 8 characters',
          },
        })}
        label="Password"
        type="password"
        placeholder="Enter password (min 8 characters)"
        error={errors.password?.message}
        required
        containerClassName="mb-4"
        disabled={isLoading}
        autoComplete="new-password"
      />

      {/* Password confirmation field */}
      <Input
        {...register('passwordConfirmation', {
          required: 'Please confirm your password',
          validate: (value) => {
            const password = getValues('password');
            if (value !== password) {
              return 'Passwords do not match';
            }
            return true;
          },
        })}
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
        error={errors.passwordConfirmation?.message}
        required
        containerClassName="mb-6"
        disabled={isLoading}
        autoComplete="new-password"
      />

      {/* Submit button */}
      <Button
        type="submit"
        variant="primary"
        size="md"
        fullWidth
        isLoading={isLoading}
        loadingText="Creating account..."
      >
        Create Account
      </Button>
    </form>
  );
};

SignupForm.displayName = 'SignupForm';
