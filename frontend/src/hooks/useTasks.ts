// @specs/1-frontend-phase-ii/spec.md - useTasks hook
// User Story 3: Tasks dashboard

'use client';

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api';
import {
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  ListTasksResponse,
  TasksContextType,
} from '@/types/task';

/**
 * Hook for managing tasks
 * Provides methods to fetch, create, update, delete, and toggle task completion
 */
export const useTasks = (): Omit<TasksContextType, 'clearError'> & { clearError: () => void } => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch all tasks for the authenticated user
   */
  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<ListTasksResponse>('/api/tasks');
      setTasks(response.tasks || []);
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to fetch tasks';
      setError(errorMessage);
      console.error('Fetch tasks error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Create a new task
   */
  const createTask = useCallback(async (data: CreateTaskRequest): Promise<Task> => {
    setError(null);

    try {
      const response = await apiClient.post<{ task: Task }>('/api/tasks', data);
      const newTask = response.task;

      // Add to local state
      setTasks((prev) => [...prev, newTask]);

      return newTask;
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to create task';
      setError(errorMessage);
      throw err;
    }
  }, []);

  /**
   * Update an existing task
   */
  const updateTask = useCallback(async (id: string, data: UpdateTaskRequest): Promise<Task> => {
    setError(null);

    try {
      const response = await apiClient.put<{ task: Task }>(`/api/tasks/${id}`, data);
      const updatedTask = response.task;

      // Update local state
      setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));

      return updatedTask;
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to update task';
      setError(errorMessage);

      // If permission denied, it's a user data isolation issue
      if (err?.status === 403) {
        console.error('Attempted to update task not owned by user');
      }

      throw err;
    }
  }, []);

  /**
   * Delete a task
   */
  const deleteTask = useCallback(async (id: string): Promise<void> => {
    setError(null);

    try {
      await apiClient.delete(`/api/tasks/${id}`);

      // Remove from local state
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to delete task';
      setError(errorMessage);

      if (err?.status === 403) {
        console.error('Attempted to delete task not owned by user');
      }

      throw err;
    }
  }, []);

  /**
   * Toggle task completion status
   */
  const toggleTaskComplete = useCallback(async (id: string, completed: boolean): Promise<Task> => {
    setError(null);

    try {
      const response = await apiClient.patch<{ task: Task }>(`/api/tasks/${id}/complete`, {
        completed,
      });
      const updatedTask = response.task;

      // Update local state
      setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));

      return updatedTask;
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to toggle task';
      setError(errorMessage);

      if (err?.status === 403) {
        console.error('Attempted to toggle task not owned by user');
      }

      throw err;
    }
  }, []);

  /**
   * Clear error message
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    tasks,
    isLoading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    clearError,
  };
};
