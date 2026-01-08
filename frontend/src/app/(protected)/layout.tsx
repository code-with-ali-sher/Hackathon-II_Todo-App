// @specs/1-frontend-phase-ii/spec.md - Protected layout
// User Story 2: Protected routes require authentication
// Route group: (protected) for authenticated routes

'use client';

import React from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

/**
 * Layout for protected routes - enforces authentication
 * All routes under (protected) will require authentication to access
 */
export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
