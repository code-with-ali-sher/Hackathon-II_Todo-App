// @specs/1-frontend-phase-ii/spec.md - Task management types
// Data model: https://specs/1-frontend-phase-ii/data-model.md

/**
 * Task entity - represents a user's todo task
 */
export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Create task request payload
 */
export interface CreateTaskRequest {
  title: string;
  description?: string;
}

/**
 * Create task response payload
 */
export interface CreateTaskResponse {
  task: Task;
}

/**
 * Update task request payload
 */
export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

/**
 * Update task response payload
 */
export interface UpdateTaskResponse {
  task: Task;
}

/**
 * Delete task response payload
 */
export interface DeleteTaskResponse {
  success: boolean;
  message: string;
}

/**
 * List tasks response payload
 */
export interface ListTasksResponse {
  tasks: Task[];
  total: number;
}

/**
 * Task completion toggle request
 */
export interface ToggleTaskCompleteRequest {
  completed: boolean;
}

/**
 * Task completion toggle response
 */
export interface ToggleTaskCompleteResponse {
  task: Task;
}

/**
 * Tasks context state
 */
export interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Tasks context methods
 */
export interface TasksContextType extends TasksState {
  fetchTasks: () => Promise<void>;
  createTask: (data: CreateTaskRequest) => Promise<Task>;
  updateTask: (id: string, data: UpdateTaskRequest) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string, completed: boolean) => Promise<Task>;
  clearError: () => void;
}
