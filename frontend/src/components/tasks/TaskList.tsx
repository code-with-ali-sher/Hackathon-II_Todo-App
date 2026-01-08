// @specs/1-frontend-phase-ii/spec.md - TaskList component
// User Story 3: View and manage tasks dashboard

'use client';

import React, { useEffect, useState } from 'react';
import { TaskItem } from './TaskItem';
import { CreateTaskModal } from './CreateTaskModal';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { useTasks } from '@/hooks/useTasks';

/**
 * TaskList component - displays user's tasks with CRUD operations
 * References: @specs/1-frontend-phase-ii/spec.md scenarios 1, 5, 6
 */
export const TaskList: React.FC = () => {
  const { tasks, isLoading, error, fetchTasks, clearError } = useTasks();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateClick = () => {
    setIsCreateModalOpen(true);
  };

  const handleCreateModalClose = () => {
    setIsCreateModalOpen(false);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" message="Loading tasks..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Error message */}
      {error && <ErrorMessage message={error} dismissible onDismiss={clearError} />}

      {/* Create Task button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-900">Your Tasks</h2>
        <Button
          onClick={handleCreateClick}
          variant="primary"
          size="md"
          disabled={isLoading}
        >
          + Create Task
        </Button>
      </div>

      {/* Task list or empty state */}
      {tasks.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <svg
            className="w-12 h-12 text-gray-400 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-lg text-gray-600 mb-4">No tasks yet. Create one to get started!</p>
          <Button
            onClick={handleCreateClick}
            variant="primary"
            size="md"
          >
            Create Your First Task
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      )}

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={handleCreateModalClose}
      />
    </div>
  );
};

TaskList.displayName = 'TaskList';
