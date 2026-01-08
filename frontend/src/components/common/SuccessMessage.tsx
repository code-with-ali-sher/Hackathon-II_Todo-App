// @specs/1-frontend-phase-ii/spec.md - SuccessMessage component
// Base styles: frontend/src/styles/globals.css

'use client';

import React from 'react';

export interface SuccessMessageProps {
  /**
   * Success message text
   */
  message: string;

  /**
   * Show close button
   */
  dismissible?: boolean;

  /**
   * Auto-dismiss after milliseconds (0 = no auto-dismiss)
   */
  autoDismiss?: number;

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
 * SuccessMessage component for displaying success information
 */
export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  message,
  dismissible = true,
  autoDismiss = 5000,
  onDismiss,
  variant = 'alert',
  containerClassName,
  icon,
}) => {
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    if (autoDismiss && autoDismiss > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onDismiss?.();
      }, autoDismiss);

      return () => clearTimeout(timer);
    }
  }, [autoDismiss, onDismiss]);

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  if (!isVisible) {
    return null;
  }

  if (variant === 'inline') {
    return (
      <p className={`text-sm text-success-600 ${containerClassName || ''}`} role="status">
        {icon && <span className="inline mr-1">{icon}</span>}
        {message}
      </p>
    );
  }

  // Alert variant
  return (
    <div
      className={`
        p-4 rounded-lg bg-success-50 border border-success-200
        flex items-start justify-between gap-3
        ${containerClassName || ''}
      `}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        {icon || (
          <svg
            className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        )}
        <p className="text-sm text-success-800">{message}</p>
      </div>

      {dismissible && (
        <button
          onClick={handleDismiss}
          className="text-success-600 hover:text-success-700 flex-shrink-0"
          aria-label="Dismiss success message"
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

SuccessMessage.displayName = 'SuccessMessage';
