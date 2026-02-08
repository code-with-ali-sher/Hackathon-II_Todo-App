// Tasks page - authenticated dashboard showing user's tasks
// Implements protection that checks for token in localStorage

'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { TaskList } from '@/components/tasks/TaskList';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

/**
 * Tasks page - authenticated dashboard showing user's tasks
 * Route: /tasks (protected)
 */
export default function TasksPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for token in localStorage
    const token = localStorage.getItem('auth_token');
    
    // If token missing, redirect to /login
    if (!token) {
      router.push('/login');
      return;
    }
    
    // If token exists, allow access to tasks page
    setIsLoading(false);
  }, [router]);

  // Show loading spinner while checking auth status
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" message="Checking authentication..." />
      </div>
    );
  }

  // Render the tasks page only if authenticated
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <TaskList />
      </main>
    </div>
  );
}
