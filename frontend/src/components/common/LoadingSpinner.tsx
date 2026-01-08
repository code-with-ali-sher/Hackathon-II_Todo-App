// @specs/1-frontend-phase-ii/spec.md - LoadingSpinner component
// Animations: frontend/src/styles/globals.css

'use client';

import React from 'react';

export interface LoadingSpinnerProps {
  /**
   * Size of spinner
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Optional message displayed below spinner
   */
  message?: string;

  /**
   * Message alignment
   */
  messageAlign?: 'center' | 'left' | 'right';

  /**
   * Container class name for custom styling
   */
  containerClassName?: string;

  /**
   * Color of spinner (uses CSS color names or Tailwind classes)
   */
  color?: string;

  /**
   * Full screen overlay loader
   */
  fullScreen?: boolean;

  /**
   * Overlay opacity (0-100)
   */
  overlayOpacity?: number;
}

/**
 * Loading spinner component with optional message
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  message,
  messageAlign = 'center',
  containerClassName,
  color = 'currentColor',
  fullScreen = false,
  overlayOpacity = 50,
}) => {
  // Size dimensions
  const sizeMap = {
    sm: '24',
    md: '40',
    lg: '56',
  };

  const spinnerSize = sizeMap[size];

  // Text size classes for message
  const textSizeMap = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const messageTextSize = textSizeMap[size];

  // Message alignment
  const alignmentClass = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right',
  }[messageAlign];

  if (fullScreen) {
    return (
      <div
        className="fixed inset-0 flex items-center justify-center z-50 bg-white"
        style={{ opacity: overlayOpacity / 100 }}
      >
        <div className="flex flex-col items-center gap-4">
          <svg
            className={`w-${spinnerSize} h-${spinnerSize} animate-spin-smooth`}
            style={{ width: spinnerSize, height: spinnerSize }}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-busy="true"
            aria-label="Loading"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke={color}
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill={color}
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {message && <p className={`${messageTextSize} ${alignmentClass} text-gray-600`}>{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center gap-2 ${containerClassName || ''}`}>
      <svg
        className={`animate-spin-smooth`}
        style={{ width: spinnerSize, height: spinnerSize }}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-busy="true"
        aria-label="Loading"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke={color}
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill={color}
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {message && <p className={`${messageTextSize} ${alignmentClass} text-gray-600`}>{message}</p>}
    </div>
  );
};

LoadingSpinner.displayName = 'LoadingSpinner';
