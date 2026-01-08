// @specs/1-frontend-phase-ii/spec.md - ErrorMessage component
// Base styles: frontend/src/styles/globals.css

'use client';

import React from 'react';

export interface ErrorMessageProps {
  /**
   * Error message text
   */
  message: string;

  /**
   * Show close button
   */
  dismissible?: boolean;

  /**
   * Callback when dismissed
   */
  onDismiss?: () => void;

  /**
   * Message style - alert vs inline
   */
  variant?: 'alert' | 'inline';

  /**
   * Container class name for custom styling
   */
  containerClassName?: string;

  /**
   * Icon to display (optional)
   */
  icon?: React.ReactNode;
}

/**
 * ErrorMessage component for displaying error information
 */
export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  dismissible = false,
  onDismiss,
  variant = 'alert',
  containerClassName,
  icon,
}) => {
  const [isVisible, setIsVisible] = React.useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  if (!isVisible) {
    return null;
  }

  if (variant === 'inline') {
    return (
      <p className={`text-sm text-danger-600 ${containerClassName || ''}`} role="alert">
        {icon && <span className="inline mr-1">{icon}</span>}
        {message}
      </p>
    );
  }

  // Alert variant
  return (
    <div
      className={`
        p-4 rounded-lg bg-danger-50 border border-danger-200
        flex items-start justify-between gap-3
        ${containerClassName || ''}
      `}
      role="alert"
    >
      <div className="flex items-start gap-3">
        {icon || (
          <svg
            className="w-5 h-5 text-danger-600 flex-shrink-0 mt-0.5"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        )}
        <p className="text-sm text-danger-800">{message}</p>
      </div>

      {dismissible && (
        <button
          onClick={handleDismiss}
          className="text-danger-600 hover:text-danger-700 flex-shrink-0"
          aria-label="Dismiss error"
          type="button"
        >
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

ErrorMessage.displayName = 'ErrorMessage';
