// useTasks hook for Better Auth integration
// Updated to work with token-based authentication

'use client';

import { useState, useCallback } from 'react';
import { useAuth } from './useAuth'; // Import useAuth hook to get user info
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
  const { user } = useAuth(); // Get the authenticated user
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper function to get user ID
  const getUserId = useCallback((): string => {
    if (!user || !user.id) {
      throw new Error('User not authenticated or user ID not available');
    }
    return user.id;
  }, [user]);

  /**
   * Fetch all tasks for the authenticated user
   */
  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Use the user ID from the auth context
      const userId = getUserId();
      const response = await apiClient.get<ListTasksResponse>(`/api/${userId}/tasks`);
      setTasks(response.tasks || []);
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to fetch tasks';
      setError(errorMessage);
      console.error('Fetch tasks error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [getUserId]);

  /**
   * Create a new task
   */
  const createTask = useCallback(async (data: CreateTaskRequest): Promise<Task> => {
    setError(null);

    try {
      const userId = getUserId();
      const response = await apiClient.post<{ task: Task }>(`/api/${userId}/tasks`, data);
      const newTask = response.task;

      // Add to local state
      setTasks((prev) => [...prev, newTask]);

      return newTask;
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to create task';
      setError(errorMessage);
      throw err;
    }
  }, [getUserId]);

  /**
   * Update an existing task
   */
  const updateTask = useCallback(async (id: string, data: UpdateTaskRequest): Promise<Task> => {
    setError(null);

    try {
      const userId = getUserId();
      const response = await apiClient.put<{ task: Task }>(`/api/${userId}/tasks/${id}`, data);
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
  }, [getUserId]);

  /**
   * Delete a task
   */
  const deleteTask = useCallback(async (id: string): Promise<void> => {
    setError(null);

    try {
      const userId = getUserId();
      await apiClient.delete(`/api/${userId}/tasks/${id}`);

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
  }, [getUserId]);

  /**
   * Toggle task completion status
   */
  const toggleTaskComplete = useCallback(async (id: string, completed: boolean): Promise<Task> => {
    setError(null);

    try {
      const userId = getUserId();
      const response = await apiClient.patch<{ task: Task }>(`/api/${userId}/tasks/${id}/complete`, {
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
  }, [getUserId]);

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
