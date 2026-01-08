// @specs/1-frontend-phase-ii/spec.md - TextArea component
// Base styles: frontend/src/styles/globals.css

'use client';

import React from 'react';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * Label text
   */
  label?: string;

  /**
   * Error message
   */
  error?: string;

  /**
   * Helper text displayed below textarea
   */
  helperText?: string;

  /**
   * Show required indicator
   */
  required?: boolean;

  /**
   * Show character count
   */
  showCharCount?: boolean;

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
 * TextArea component with label, error, helper text, and character count
 */
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      error,
      helperText,
      required,
      showCharCount = false,
      containerClassName,
      labelClassName,
      disabled,
      className,
      id,
      maxLength,
      value,
      ...props
    },
    ref
  ) => {
    const inputId = id || `textarea-${Math.random()}`;
    const currentLength = typeof value === 'string' ? value.length : 0;

    // TextArea classes with error state
    const textareaClasses = `
      input-base
      resize-none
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

        <textarea
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={textareaClasses}
          maxLength={maxLength}
          value={value}
          {...props}
        />

        {error && (
          <p className="text-sm text-danger-500 mt-1" role="alert">
            {error}
          </p>
        )}

        {showCharCount && maxLength && (
          <p className="text-xs text-gray-500 mt-1">
            {currentLength} / {maxLength}
          </p>
        )}

        {helperText && !error && (
          <p className="text-sm text-gray-500 mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';
