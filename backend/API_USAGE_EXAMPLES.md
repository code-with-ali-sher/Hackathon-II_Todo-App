# API Usage Examples for Todo App Backend

This document provides examples of how to use the Todo App Backend API.

## Authentication

All endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <jwt_token_here>
```

The JWT token is issued by Better Auth from the frontend and must be validated against the shared secret.

## Endpoints

### 1. Get All Tasks for User
**GET** `/api/{user_id}/tasks`

#### Example Request:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     http://localhost:8000/api/user_abc123/tasks
```

#### Example Response:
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
    }
  ],
  "total_count": 1
}
```

### 2. Create New Task
**POST** `/api/{user_id}/tasks`

#### Example Request:
```bash
curl -X POST \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"title":"New task","description":"Task description","completed":false}' \
     http://localhost:8000/api/user_abc123/tasks
```

#### Example Response:
```json
{
  "id": 2,
  "user_id": "user_abc123",
  "title": "New task",
  "description": "Task description",
  "completed": false,
  "created_at": "2023-10-01T12:00:00Z",
  "updated_at": "2023-10-01T12:00:00Z"
}
```

### 3. Get Single Task
**GET** `/api/{user_id}/tasks/{id}`

#### Example Request:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     http://localhost:8000/api/user_abc123/tasks/1
```

#### Example Response:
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

### 4. Update Task
**PUT** `/api/{user_id}/tasks/{id}`

#### Example Request:
```bash
curl -X PUT \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"title":"Updated task title","description":"Updated description","completed":true}' \
     http://localhost:8000/api/user_abc123/tasks/1
```

#### Example Response:
```json
{
  "id": 1,
  "user_id": "user_abc123",
  "title": "Updated task title",
  "description": "Updated description",
  "completed": true,
  "created_at": "2023-10-01T10:00:00Z",
  "updated_at": "2023-10-01T14:30:00Z"
}
```

### 5. Delete Task
**DELETE** `/api/{user_id}/tasks/{id}`

#### Example Request:
```bash
curl -X DELETE \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:8000/api/user_abc123/tasks/1
```

#### Example Response:
HTTP Status Code: 204 (No Content)

### 6. Toggle Task Completion
**PATCH** `/api/{user_id}/tasks/{id}/complete`

#### Example Request:
```bash
curl -X PATCH \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"completed":true}' \
     http://localhost:8000/api/user_abc123/tasks/1/complete
```

#### Example Response:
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

## Error Handling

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

## Integration with Frontend

The backend is designed to work seamlessly with the frontend that uses Better Auth. Ensure that:

1. The `BETTER_AUTH_SECRET` in the backend matches the one used in the frontend
2. The frontend sends JWT tokens in the `Authorization: Bearer <token>` header
3. The user ID in the JWT token matches the user ID in the API path