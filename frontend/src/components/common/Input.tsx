// @specs/1-frontend-phase-ii/spec.md - Input component
// Base styles: frontend/src/styles/globals.css

'use client';

import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Label text
   */
  label?: string;

  /**
   * Error message
   */
  error?: string;

  /**
   * Helper text displayed below input
   */
  helperText?: string;

  /**
   * Show required indicator
   */
  required?: boolean;

  /**
   * Container class name
   */
  containerClassName?: string;

  /**
   * Label class name
   */
  labelClassName?: string;
}

/**
 * Input component with label, error, and helper text
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      required,
      containerClassName,
      labelClassName,
      disabled,
      className,
      id,
      ...props
    },
    ref
  ) => {
    // Use the provided id or generate a consistent one
    const inputId = id || undefined;

    // Input classes with error state
    const inputClasses = `
      input-base
      ${error ? 'border-danger-500 focus:ring-danger-500' : ''}
      ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}
      ${className || ''}
    `.trim();

    return (
      <div className={containerClassName}>
        {label && (
          <label htmlFor={inputId} className={labelClassName}>
            {label}
            {required && <span className="text-danger-500 ml-1">*</span>}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={inputClasses}
          {...props}
        />

        {error && (
          <p className="text-sm text-danger-500 mt-1" role="alert">
            {error}
          </p>
        )}

        {helperText && !error && (
          <p className="text-sm text-gray-500 mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
