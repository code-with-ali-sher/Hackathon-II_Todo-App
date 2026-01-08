// @specs/1-frontend-phase-ii/spec.md - Tasks page
// User Story 3: View and manage tasks dashboard

'use client';

import React from 'react';
import { Header } from '@/components/layout/Header';
import { TaskList } from '@/components/tasks/TaskList';

/**
 * Tasks page - authenticated dashboard showing user's tasks
 * Route: /tasks (protected)
 */
export default function TasksPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <TaskList />
      </main>
    </div>
  );
}
