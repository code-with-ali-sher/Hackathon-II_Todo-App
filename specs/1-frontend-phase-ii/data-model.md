# Phase 1 Data Model: Frontend State & Entities

**Date**: 2026-01-08
**Feature**: Phase II Frontend - Todo Application
**Branch**: `1-frontend-phase-ii`

## Overview

This document defines the data entities, state structures, and relationships for the Phase II Frontend.

---

## 1. Core Entities

### User
Represents an authenticated user account.

```typescript
interface User {
  id: string;                    // Unique identifier from backend
  email: string;                 // User's email address (login identifier)
  createdAt: string;             // ISO 8601 timestamp
}

// Validation Rules (from @specs/1-frontend-phase-ii/spec.md FR-002, FR-003, FR-004)
export const validateUserEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUserPassword = (password: string): boolean => {
  return password.length >= 8;  // Minimum 8 characters (FR-004)
};
```

### Task
Represents a todo item created by a user.

```typescript
interface Task {
  id: string;                    // Unique identifier from backend
  userId: string;                // Owner's user ID (implicit in requests)
  title: string;                 // Task title (required, max 255 chars)
  description?: string;          // Optional task description
  completed: boolean;            // Completion status (default: false)
  createdAt: string;             // ISO 8601 timestamp
  updatedAt: string;             // ISO 8601 timestamp
}

// Validation Rules (from @specs/1-frontend-phase-ii/spec.md FR-018)
export const validateTaskTitle = (title: string): boolean => {
  return title.trim().length > 0 && title.length <= 255;
};

export const validateTaskDescription = (description?: string): boolean => {
  return !description || description.length <= 2000;
};

// UI State for Task (for frontend use)
interface TaskUIState extends Task {
  isLoading?: boolean;           // API operation in progress
  error?: string;                // Error message if operation failed
}
```

### AuthToken
Represents a JWT authentication token.

```typescript
interface AuthToken {
  token: string;                 // JWT token value
  expiresAt: number;             // Unix timestamp (milliseconds)
  issuedAt: number;              // Unix timestamp (milliseconds)
}

// Token Claims (decoded from JWT payload)
interface TokenClaims {
  sub: string;                   // Subject (user ID)
  email: string;                 // User email
  iat: number;                   // Issued at (Unix timestamp, seconds)
  exp: number;                   // Expiration (Unix timestamp, seconds)
  iss?: string;                  // Issuer (optional, from backend)
}

// Validation Rules
export const isTokenExpired = (token: AuthToken): boolean => {
  const now = Date.now();
  return now >= token.expiresAt;
};

export const getTokenExpiresIn = (token: AuthToken): number => {
  // Milliseconds until expiration
  return Math.max(0, token.expiresAt - Date.now());
};
```

---

## 2. Frontend State Structure

### AuthContext State
Manages global authentication state.

```typescript
interface AuthContextType {
  // Current State
  user: User | null;                   // Current authenticated user (null if not authenticated)
  token: AuthToken | null;             // Current JWT token (null if not authenticated)
  isLoading: boolean;                  // Auth operation in progress (login/signup)
  error: string | null;                // Auth error message (if operation failed)

  // Auth Actions
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;                  // Clear auth state and token
  clearError: () => void;              // Clear error message

  // Derived State
  isAuthenticated: boolean;            // Convenience flag (user !== null && token !== null)
  isSessionExpired: boolean;           // True if token exists but is expired
}

// Provider Implementation
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### TasksContext State
Manages task list and operations.

```typescript
interface TasksContextType {
  // Current State
  tasks: Task[];                       // List of user's tasks
  isLoading: boolean;                  // Tasks fetch/operation in progress
  error: string | null;                // Tasks operation error

  // Task Actions
  fetchTasks: () => Promise<void>;     // Fetch all tasks from backend
  createTask: (task: Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<Task>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;  // Toggle completion status
  clearError: () => void;              // Clear error message

  // Derived State
  completedCount: number;              // Number of completed tasks
  pendingCount: number;                // Number of pending (incomplete) tasks
  hasEmptyState: boolean;              // True if no tasks exist
}

// Provider Implementation
export const useTasks = (): TasksContextType => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within TasksProvider');
  }
  return context;
};
```

---

## 3. Form Data Models

### SignupFormData
Form input for user registration.

```typescript
interface SignupFormData {
  email: string;                       // User's email (required, must be valid)
  password: string;                    // User's password (required, >= 8 chars)
  confirmPassword: string;             // Password confirmation (must match password)
}

// Validation Schema (React Hook Form + TypeScript)
export const signupSchema = {
  email: {
    required: 'Email is required',
    validate: (value: string) => validateUserEmail(value) || 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
    validate: (value: string) => validateUserPassword(value) || 'Password must be at least 8 characters',
  },
  confirmPassword: {
    required: 'Password confirmation is required',
    validate: (value: string, formValues: SignupFormData) =>
      value === formValues.password || 'Passwords do not match',
  },
};

// Error Messages (from @specs/1-frontend-phase-ii/spec.md)
export const signupErrorMessages = {
  EMAIL_REQUIRED: 'Email is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  EMAIL_TAKEN: 'Email already registered',  // From backend 400 error
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORDS_MISMATCH: 'Passwords do not match',
  SIGNUP_FAILED: 'Signup failed. Please try again.',
};
```

### LoginFormData
Form input for user authentication.

```typescript
interface LoginFormData {
  email: string;                       // User's email (required)
  password: string;                    // User's password (required)
}

// Validation Schema
export const loginSchema = {
  email: {
    required: 'Email is required',
    validate: (value: string) => !value || validateUserEmail(value) || 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
  },
};

// Error Messages (from @specs/1-frontend-phase-ii/spec.md)
export const loginErrorMessages = {
  EMAIL_REQUIRED: 'Email is required',
  PASSWORD_REQUIRED: 'Password is required',
  INVALID_CREDENTIALS: 'Invalid email or password',
  SESSION_EXPIRED: 'Your session has expired',
  LOGIN_FAILED: 'Login failed. Please try again.',
};
```

### CreateTaskFormData
Form input for creating a new task.

```typescript
interface CreateTaskFormData {
  title: string;                       // Task title (required, max 255 chars)
  description?: string;                // Task description (optional, max 2000 chars)
}

// Validation Schema
export const createTaskSchema = {
  title: {
    required: 'Task title is required',
    validate: (value: string) => validateTaskTitle(value) || 'Task title cannot be empty',
  },
  description: {
    validate: (value?: string) => validateTaskDescription(value) || 'Description is too long',
  },
};

// Error Messages
export const createTaskErrorMessages = {
  TITLE_REQUIRED: 'Task title is required',
  DESCRIPTION_TOO_LONG: 'Description is too long (max 2000 characters)',
  CREATION_FAILED: 'Failed to create task. Please try again.',
};
```

### EditTaskFormData
Form input for editing an existing task.

```typescript
interface EditTaskFormData {
  title?: string;                      // Updated title (optional if not changing)
  description?: string;                // Updated description (optional if not changing)
}

// Validation Schema
export const editTaskSchema = {
  title: {
    validate: (value?: string) => !value || validateTaskTitle(value) || 'Task title cannot be empty',
  },
  description: {
    validate: (value?: string) => validateTaskDescription(value) || 'Description is too long',
  },
};

// Error Messages
export const editTaskErrorMessages = {
  TITLE_REQUIRED: 'Task title is required',
  DESCRIPTION_TOO_LONG: 'Description is too long (max 2000 characters)',
  EDIT_FAILED: 'Failed to update task. Please try again.',
};
```

---

## 4. API Request/Response Models

### Authentication API

#### POST /api/auth/signup
```typescript
// Request
interface SignupRequest {
  email: string;
  password: string;
}

// Response (200 OK)
interface SignupResponse {
  user: User;
  token: string;                       // JWT token
  expiresIn: number;                   // Seconds until expiration
}

// Error Response (400 Bad Request)
interface SignupError {
  error: string;
  message: string;                     // 'Email already registered' or validation error
}
```

#### POST /api/auth/login
```typescript
// Request
interface LoginRequest {
  email: string;
  password: string;
}

// Response (200 OK)
interface LoginResponse {
  user: User;
  token: string;                       // JWT token
  expiresIn: number;                   // Seconds until expiration
}

// Error Response (400/401)
interface LoginError {
  error: string;
  message: string;                     // 'Invalid email or password'
}
```

#### POST /api/auth/logout
```typescript
// Request: none (token in Authorization header)

// Response (200 OK)
interface LogoutResponse {
  success: boolean;
}
```

### Tasks API

#### GET /api/tasks
```typescript
// Request: none (user ID implicit from token)

// Response (200 OK)
interface FetchTasksResponse {
  tasks: Task[];
}

// Error Response (401 Unauthorized)
// Handled by api.ts: auto-logout, redirect to login
```

#### POST /api/tasks
```typescript
// Request
interface CreateTaskRequest {
  title: string;
  description?: string;
}

// Response (201 Created)
interface CreateTaskResponse {
  task: Task;
}

// Error Response (400 Bad Request)
interface CreateTaskError {
  error: string;
  message: string;
}
```

#### PUT /api/tasks/{id}
```typescript
// Request
interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

// Response (200 OK)
interface UpdateTaskResponse {
  task: Task;
}

// Error Response (400/404/403)
```

#### DELETE /api/tasks/{id}
```typescript
// Request: none (ID in URL, user ID implicit from token)

// Response (204 No Content or 200 OK)
interface DeleteTaskResponse {
  success: boolean;
}

// Error Response (404/403)
```

#### PATCH /api/tasks/{id}/complete
```typescript
// Request
interface ToggleCompleteRequest {
  completed: boolean;
}

// Response (200 OK)
interface ToggleCompleteResponse {
  task: Task;
}
```

---

## 5. UI State & Component Props

### Button Component Props
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;                 // Disable and show spinner
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}
```

### Input Component Props
```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;                      // Label text (optional)
  error?: string;                      // Error message (displays if present)
  required?: boolean;
  helperText?: string;                 // Help text below input
  className?: string;
  labelClassName?: string;
  errorClassName?: string;
}
```

### Modal Component Props
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;             // Optional footer with buttons
  closeButton?: boolean;                 // Show X close button (default: true)
  className?: string;
}
```

### TaskItem Component Props
```typescript
interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string, completed: boolean) => void;
  isLoading?: boolean;
}
```

### LoadingSpinner Component Props
```typescript
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;                    // Optional loading message
  className?: string;
}
```

---

## 6. State Transitions & Flows

### Authentication Flow

```
[Initial State]
  user = null
  token = null
  isAuthenticated = false

  ↓ User clicks Login

[Login Form Submitted]
  isLoading = true

  ↓ POST /api/auth/login succeeds

[Login Success]
  isLoading = false
  user = response.user
  token = response.token
  isAuthenticated = true
  Error = null
  → Redirect to /tasks

  ↓ POST /api/auth/login fails

[Login Error]
  isLoading = false
  error = response.message  // "Invalid email or password"
  → Display error on form

  ↓ Token expires or 401 received

[Session Expired]
  user = null
  token = null
  isAuthenticated = false
  → Auto-redirect to /login with message
```

### Task List Flow

```
[Initial State]
  tasks = []
  isLoading = true

  ↓ Component mounts, calls fetchTasks()

[Fetching Tasks]
  isLoading = true

  ↓ GET /api/tasks succeeds

[Tasks Loaded]
  isLoading = false
  tasks = response.tasks
  error = null
  → Display task list or empty state

  ↓ User creates new task

[Creating Task]
  isLoading = true  (for form, not list)

  ↓ POST /api/tasks succeeds

[Task Created]
  tasks.push(newTask)  // Add to list
  isLoading = false
  → Reset form, show success message

  ↓ User deletes task

[Deleting Task]
  tasks = tasks.filter(t => t.id !== taskId)  // Optimistic update
  → DELETE /api/tasks/{id}

  ↓ DELETE succeeds

[Task Deleted]
  (State already updated optimistically)
  → Show success message
```

---

## 7. Validation Rules Summary

| Entity | Field | Rules | Error Message |
|--------|-------|-------|----------------|
| User | email | Required, valid email format | "Please enter a valid email address" |
| User | password | Required, >= 8 characters | "Password must be at least 8 characters" |
| User | confirmPassword | Required, must match password | "Passwords do not match" |
| Task | title | Required, 1-255 characters | "Task title is required" |
| Task | description | Optional, max 2000 characters | "Description is too long" |
| Task | completed | Boolean | N/A |

---

## 8. Error States & Handling

### API Error Codes & Frontend Handling

| Status | Meaning | Frontend Action | User Message |
|--------|---------|-----------------|--------------|
| 200-299 | Success | Update state | None (or success toast) |
| 400 | Bad Request | Display validation errors | "Please check your input" or specific error |
| 401 | Unauthorized | Clear auth, redirect to login | "Your session has expired" |
| 403 | Forbidden | Display error | "You don't have permission to do this" |
| 500 | Server Error | Display generic error | "Something went wrong. Please try again." |
| Network | Connection Error | Display error | "Network error. Please check your connection." |

### Frontend Error Boundaries

1. **Login/Signup Form**: Field-level validation errors + form submission error
2. **Task List**: Loading error banner if fetch fails
3. **Task Operations**: Toast notification for create/update/delete errors
4. **Global**: Error boundary catches unexpected React errors

---

## 9. Type Safety Exports

All types exported from `/frontend/src/types/` for use throughout codebase:

```typescript
// types/auth.ts
export type { User, AuthToken, TokenClaims };
export type { SignupFormData, LoginFormData };
export type { SignupRequest, SignupResponse, LoginRequest, LoginResponse };

// types/task.ts
export type { Task, TaskUIState };
export type { CreateTaskFormData, EditTaskFormData };
export type { CreateTaskRequest, CreateTaskResponse };

// types/index.ts
export * from './auth';
export * from './task';
```

---

## Next Steps

1. ✅ Data model defined and documented
2. → Create API contracts documentation (contracts/)
3. → Create TypeScript types based on this model
4. → Set up React Context providers with state management
5. → Begin component implementation per plan.md
