# API Contract: Task Management Endpoints

## Overview
This document specifies the API contracts for the task management functionality of the Todo application backend.

## Base URL
```
https://api.yourdomain.com (or http://localhost:8000 during development)
```

## Authentication
All endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token_here>
```

The JWT token is issued by Better Auth from the frontend and must be validated against the shared secret.

## Common Error Responses
All endpoints may return the following error responses:

### 401 Unauthorized
```json
{
  "detail": "Not authenticated"
}
```

### 403 Forbidden
```json
{
  "detail": "User ID in token does not match user ID in URL"
}
```

### 404 Not Found
```json
{
  "detail": "Task not found"
}
```

### 422 Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "title"],
      "msg": "Field required",
      "type": "missing"
    }
  ]
}
```

## Endpoints

### 1. Get All Tasks for User
**GET** `/api/{user_id}/tasks`

#### Description
Retrieve all tasks for a specific user.

#### Path Parameters
- `user_id` (string, required): The ID of the user whose tasks to retrieve

#### Headers
- `Authorization: Bearer <jwt_token>`

#### Query Parameters
- `completed` (boolean, optional): Filter tasks by completion status
- `limit` (integer, optional): Maximum number of tasks to return (default: 100)
- `offset` (integer, optional): Number of tasks to skip (for pagination)

#### Response 200 (Success)
```json
{
  "tasks": [
    {
      "id": 1,
      "user_id": "user_abc123",
      "title": "Complete project proposal",
      "description": "Finish the project proposal document and send for review",
      "completed": false,
      "created_at": "2023-10-01T10:00:00Z",
      "updated_at": "2023-10-01T10:00:00Z"
    },
    {
      "id": 2,
      "user_id": "user_abc123",
      "title": "Buy groceries",
      "description": "",
      "completed": true,
      "created_at": "2023-10-01T09:00:00Z",
      "updated_at": "2023-10-01T11:30:00Z"
    }
  ],
  "total_count": 2
}
```

#### Response 401 (Unauthorized)
See common error response above.

#### Response 403 (Forbidden)
See common error response above.

---

### 2. Create New Task
**POST** `/api/{user_id}/tasks`

#### Description
Create a new task for a specific user.

#### Path Parameters
- `user_id` (string, required): The ID of the user creating the task

#### Headers
- `Authorization: Bearer <jwt_token>`

#### Request Body
```json
{
  "title": "New task title",
  "description": "Optional description of the task",
  "completed": false
}
```

#### Request Body Validation
- `title` (string, required): 1-200 characters
- `description` (string, optional): max 1000 characters
- `completed` (boolean, optional): defaults to false

#### Response 201 (Created)
```json
{
  "id": 3,
  "user_id": "user_abc123",
  "title": "New task title",
  "description": "Optional description of the task",
  "completed": false,
  "created_at": "2023-10-01T12:00:00Z",
  "updated_at": "2023-10-01T12:00:00Z"
}
```

#### Response 400 (Bad Request)
For validation errors in the request body.

#### Response 401 (Unauthorized)
See common error response above.

#### Response 403 (Forbidden)
See common error response above.

---

### 3. Get Single Task
**GET** `/api/{user_id}/tasks/{id}`

#### Description
Retrieve a specific task by its ID.

#### Path Parameters
- `user_id` (string, required): The ID of the user whose task to retrieve
- `id` (integer, required): The ID of the task to retrieve

#### Headers
- `Authorization: Bearer <jwt_token>`

#### Response 200 (Success)
```json
{
  "id": 1,
  "user_id": "user_abc123",
  "title": "Complete project proposal",
  "description": "Finish the project proposal document and send for review",
  "completed": false,
  "created_at": "2023-10-01T10:00:00Z",
  "updated_at": "2023-10-01T10:00:00Z"
}
```

#### Response 401 (Unauthorized)
See common error response above.

#### Response 403 (Forbidden)
See common error response above.

#### Response 404 (Not Found)
See common error response above.

---

### 4. Update Task
**PUT** `/api/{user_id}/tasks/{id}`

#### Description
Update an existing task.

#### Path Parameters
- `user_id` (string, required): The ID of the user whose task to update
- `id` (integer, required): The ID of the task to update

#### Headers
- `Authorization: Bearer <jwt_token>`

#### Request Body
```json
{
  "title": "Updated task title",
  "description": "Updated description of the task",
  "completed": true
}
```

#### Request Body Validation
- `title` (string, required): 1-200 characters
- `description` (string, optional): max 1000 characters
- `completed` (boolean, optional)

#### Response 200 (Success)
```json
{
  "id": 1,
  "user_id": "user_abc123",
  "title": "Updated task title",
  "description": "Updated description of the task",
  "completed": true,
  "created_at": "2023-10-01T10:00:00Z",
  "updated_at": "2023-10-01T14:30:00Z"
}
```

#### Response 400 (Bad Request)
For validation errors in the request body.

#### Response 401 (Unauthorized)
See common error response above.

#### Response 403 (Forbidden)
See common error response above.

#### Response 404 (Not Found)
See common error response above.

---

### 5. Delete Task
**DELETE** `/api/{user_id}/tasks/{id}`

#### Description
Delete a specific task.

#### Path Parameters
- `user_id` (string, required): The ID of the user whose task to delete
- `id` (integer, required): The ID of the task to delete

#### Headers
- `Authorization: Bearer <jwt_token>`

#### Response 204 (No Content)
Task successfully deleted.

#### Response 401 (Unauthorized)
See common error response above.

#### Response 403 (Forbidden)
See common error response above.

#### Response 404 (Not Found)
See common error response above.

---

### 6. Toggle Task Completion
**PATCH** `/api/{user_id}/tasks/{id}/complete`

#### Description
Toggle the completion status of a task.

#### Path Parameters
- `user_id` (string, required): The ID of the user whose task to update
- `id` (integer, required): The ID of the task to update

#### Headers
- `Authorization: Bearer <jwt_token>`

#### Request Body
```json
{
  "completed": true
}
```

#### Request Body Validation
- `completed` (boolean, required): The new completion status

#### Response 200 (Success)
```json
{
  "id": 1,
  "user_id": "user_abc123",
  "title": "Complete project proposal",
  "description": "Finish the project proposal document and send for review",
  "completed": true,
  "created_at": "2023-10-01T10:00:00Z",
  "updated_at": "2023-10-01T15:00:00Z"
}
```

#### Response 400 (Bad Request)
For validation errors in the request body.

#### Response 401 (Unauthorized)
See common error response above.

#### Response 403 (Forbidden)
See common error response above.

#### Response 404 (Not Found)
See common error response above.