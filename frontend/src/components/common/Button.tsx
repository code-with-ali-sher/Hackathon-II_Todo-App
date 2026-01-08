// @specs/1-frontend-phase-ii/spec.md - Button component
// Base styles: frontend/src/styles/globals.css

'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Button style variant
   */
  variant?: 'primary' | 'secondary' | 'danger';

  /**
   * Button size
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Show loading state
   */
  isLoading?: boolean;

  /**
   * Loading indicator text
   */
  loadingText?: string;

  /**
   * Full width button
   */
  fullWidth?: boolean;

  /**
   * Children content
   */
  children: React.ReactNode;
}

/**
 * Button component with variants and states
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      loadingText = 'Loading...',
      fullWidth = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    // Base button class based on variant
    const variantClasses = {
      primary: 'button-primary',
      secondary: 'button-secondary',
      danger: 'button-danger',
    };

    // Size classes
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const baseClass = variantClasses[variant];
    const sizeClass = sizeClasses[size];
    const widthClass = fullWidth ? 'w-full' : '';
    const loadingClass = isLoading ? 'opacity-75 cursor-wait' : '';

    const finalClassName = `
      ${baseClass}
      ${sizeClass}
      ${widthClass}
      ${loadingClass}
      ${className || ''}
    `.trim();

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={finalClassName}
        {...props}
      >
        <span className="flex items-center justify-center gap-2">
          {isLoading && (
            <svg
              className="w-4 h-4 animate-spin-smooth"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          )}
          <span>{isLoading ? loadingText : children}</span>
        </span>
      </button>
    );
  }
);

Button.displayName = 'Button';
