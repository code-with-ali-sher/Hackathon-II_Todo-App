// @specs/1-frontend-phase-ii/spec.md - Modal component
// Base styles: frontend/src/styles/globals.css

'use client';

import React, { useEffect } from 'react';

export interface ModalProps {
  /**
   * Control whether modal is open
   */
  isOpen: boolean;

  /**
   * Callback when close is requested (backdrop click, ESC key, close button)
   */
  onClose: () => void;

  /**
   * Modal title
   */
  title: string;

  /**
   * Modal content
   */
  children: React.ReactNode;

  /**
   * Footer content (buttons, etc.)
   */
  footer?: React.ReactNode;

  /**
   * Allow closing via backdrop click
   */
  closeOnBackdropClick?: boolean;

  /**
   * Allow closing via ESC key
   */
  closeOnEsc?: boolean;

  /**
   * Size of modal
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Additional class name
   */
  className?: string;

  /**
   * Header class name
   */
  headerClassName?: string;

  /**
   * Footer class name
   */
  footerClassName?: string;
}

/**
 * Modal component for dialogs and forms
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  closeOnBackdropClick = true,
  closeOnEsc = true,
  size = 'md',
  className,
  headerClassName,
  footerClassName,
}) => {
  // Handle ESC key press
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Size classes
  const sizeMap = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  };

  const sizeClass = sizeMap[size];

  // Handle backdrop click
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleBackdropClick}
      role="presentation"
      aria-modal="true"
      aria-labelledby={`modal-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div className={`modal-content ${sizeClass} ${className || ''}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b border-gray-200 ${headerClassName || ''}`}>
          <h2 id={`modal-title-${title.replace(/\s+/g, '-').toLowerCase()}`} className="text-xl font-semibold text-gray-900">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close modal"
            type="button"
          >
            <svg
              className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6">{children}</div>

        {/* Footer */}
        {footer && (
          <div className={`p-6 border-t border-gray-200 flex justify-end gap-3 ${footerClassName || ''}`}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

Modal.displayName = 'Modal';
