// @specs/1-frontend-phase-ii/spec.md - TaskItem component
// User Story 3: Individual task item with CRUD operations

'use client';

import React, { useState } from 'react';
import { Task } from '@/types/task';
import { Button } from '@/components/common/Button';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { EditTaskModal } from './EditTaskModal';
import { useTasks } from '@/hooks/useTasks';

interface TaskItemProps {
  task: Task;
}

/**
 * TaskItem component - renders individual task with edit/delete/complete options
 * References: @specs/1-frontend-phase-ii/spec.md scenarios 2, 3, 4
 */
export const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const { toggleTaskComplete, deleteTask } = useTasks();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isTogglingComplete, setIsTogglingComplete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handle toggle task completion
   * Optimistic update with error recovery
   */
  const handleToggleComplete = async () => {
    setIsTogglingComplete(true);
    setError(null);

    try {
      await toggleTaskComplete(task.id, !task.completed);
    } catch (err: any) {
      setError(err?.message || 'Failed to update task');
    } finally {
      setIsTogglingComplete(false);
    }
  };

  /**
   * Handle delete task
   * Optimistic delete with error recovery
   */
  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }

    setIsDeleting(true);
    setError(null);

    try {
      await deleteTask(task.id);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete task');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
        {error && <ErrorMessage message={error} dismissible onDismiss={() => setError(null)} className="mb-3" />}

        <div className="flex items-start gap-4">
          {/* Checkbox for completion */}
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleComplete}
            disabled={isTogglingComplete}
            className="mt-1 w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
          />

          {/* Task content */}
          <div className="flex-1 min-w-0">
            <h3
              className={`text-lg font-medium ${
                task.completed ? 'text-gray-500 line-through' : 'text-gray-900'
              }`}
            >
              {task.title}
            </h3>

            {task.description && (
              <p className={`text-sm mt-1 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                {task.description}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 flex-shrink-0">
            <Button
              onClick={() => setIsEditModalOpen(true)}
              variant="secondary"
              size="sm"
              disabled={isDeleting || isTogglingComplete}
              aria-label={`Edit task "${task.title}"`}
            >
              Edit
            </Button>

            <Button
              onClick={handleDelete}
              variant="danger"
              size="sm"
              isLoading={isDeleting}
              disabled={isTogglingComplete}
              loadingText="Deleting..."
              aria-label={`Delete task "${task.title}"`}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        task={task}
      />
    </>
  );
};

TaskItem.displayName = 'TaskItem';
