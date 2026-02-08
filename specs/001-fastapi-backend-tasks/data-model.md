# Data Model: FastAPI Backend for Todo App

## Overview
This document defines the data model for the Todo application backend, specifying the entities, their attributes, relationships, and validation rules.

## Entity: Task

### Attributes
- **id** (Integer, Primary Key, Auto-generated)
  - Unique identifier for each task
  - Auto-incremented integer value

- **user_id** (String/UUID, Required, Indexed)
  - Foreign key referencing the user who owns the task
  - Comes from Better Auth user ID
  - Indexed for efficient querying

- **title** (String, Required, 1-200 characters)
  - Title of the task
  - Required field with length validation
  - Cannot be empty or exceed 200 characters

- **description** (String, Optional, Max 1000 characters)
  - Detailed description of the task
  - Optional field with maximum length of 1000 characters

- **completed** (Boolean, Required)
  - Status indicating whether the task is completed
  - Defaults to False when creating a new task

- **created_at** (DateTime, Required, Auto-populated)
  - Timestamp when the task was created
  - Automatically set when the record is first created

- **updated_at** (DateTime, Required, Auto-populated)
  - Timestamp when the task was last updated
  - Automatically updated when the record is modified

### Relationships
- **Task belongs to User**
  - Each task is associated with a single user
  - Implemented via the user_id foreign key field
  - User entity is managed by Better Auth (not stored in this system)

### Validation Rules
- **Title validation**: 
  - Required field
  - Length must be between 1 and 200 characters inclusive
  - Cannot be null or empty string

- **Description validation**:
  - Optional field
  - If provided, length must not exceed 1000 characters
  - Can be null or empty string

- **Completed validation**:
  - Boolean value
  - Defaults to False when creating a new task

- **User ownership validation**:
  - Each task must belong to the authenticated user
  - User ID in JWT token must match user_id field in the task
  - Prevents users from accessing tasks belonging to other users

### State Transitions
- **Creation**: When a task is created, `completed` is set to False by default, `created_at` and `updated_at` are set to current timestamp
- **Update**: When a task is updated, `updated_at` is set to current timestamp
- **Completion Toggle**: The `completed` field can be toggled between True and False states

## Indexes
- **Primary Key Index**: On `id` field (automatically created)
- **Foreign Key Index**: On `user_id` field (for efficient user-based queries)
- **Composite Index**: Potentially on `(user_id, completed)` for efficient filtering of completed/incomplete tasks per user