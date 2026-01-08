# Authentication API Contracts

**Date**: 2026-01-08
**Feature**: Phase II Frontend - Authentication
**Spec Reference**: @specs/1-frontend-phase-ii/spec.md (User Story 1, 2, 6; FR-006 through FR-010, FR-020)

## Overview

This document defines the request/response contracts for authentication endpoints consumed by the frontend.

---

## POST /api/auth/signup

**Purpose**: Register a new user account

**Access**: Public (no authentication required)

### Request

```typescript
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Headers**:
- `Content-Type: application/json` (required)

**Body Parameters**:
- `email` (string, required): User's email address
  - Must be valid email format
  - Must be unique (not already registered)
- `password` (string, required): User's password
  - Minimum 8 characters
  - No specific complexity requirements

**Validation**:
- Email format must pass RFC 5322 validation
- Email uniqueness checked against database
- Password minimum length enforced server-side

### Success Response (201 Created)

```json
{
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "createdAt": "2026-01-08T10:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600
}
```

**Response Fields**:
- `user.id` (string): Unique user identifier
- `user.email` (string): User's email (should match request)
- `user.createdAt` (string): ISO 8601 timestamp of account creation
- `token` (string): JWT token for subsequent requests
  - Format: `<header>.<payload>.<signature>`
  - Contains `sub` (user ID), `email`, `exp`, `iat` claims
  - Must be stored by client in HttpOnly cookie
- `expiresIn` (number): Token lifetime in seconds (e.g., 3600 = 1 hour)

**Status**: `201 Created`

### Error Responses

#### 400 Bad Request - Validation Error

```json
{
  "error": "validation_error",
  "message": "Email already registered"
}
```

**Possible Messages**:
- "Email already registered" — Email exists in database
- "Invalid email format" — Email doesn't pass validation
- "Password too short" — Password < 8 characters
- "Email is required" — Email field missing
- "Password is required" — Password field missing

**Status**: `400 Bad Request`

#### 500 Internal Server Error

```json
{
  "error": "server_error",
  "message": "An error occurred during signup. Please try again."
}
```

**Status**: `500 Internal Server Error`

### Frontend Implementation Notes

```typescript
// frontend/lib/api.ts
export const signup = async (email: string, password: string) => {
  const response = await fetch(`${API_URL}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    credentials: 'include', // Include cookies in request
  });

  if (!response.ok) {
    const error = await response.json();
    throw new APIError(error.message);
  }

  const data = await response.json();
  // Client-side: Store token in cookie (via Better Auth)
  return data;
};
```

---

## POST /api/auth/login

**Purpose**: Authenticate user and receive JWT token

**Access**: Public (no authentication required)

### Request

```typescript
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Body Parameters**:
- `email` (string, required): User's registered email
- `password` (string, required): User's password (plain text)

### Success Response (200 OK)

```json
{
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "createdAt": "2026-01-08T10:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600
}
```

**Response Fields**: Same as signup response

**Status**: `200 OK`

### Error Responses

#### 401 Unauthorized - Invalid Credentials

```json
{
  "error": "unauthorized",
  "message": "Invalid email or password"
}
```

**Possible Messages**:
- "Invalid email or password" — Email not found or password incorrect
- "Account not found" — Email doesn't exist (can be combined with above for security)

**Note**: Use generic message to prevent user enumeration

**Status**: `401 Unauthorized`

#### 400 Bad Request - Missing Fields

```json
{
  "error": "validation_error",
  "message": "Email is required"
}
```

**Status**: `400 Bad Request`

#### 500 Internal Server Error

```json
{
  "error": "server_error",
  "message": "An error occurred during login. Please try again."
}
```

**Status**: `500 Internal Server Error`

### Frontend Implementation Notes

```typescript
export const login = async (email: string, password: string) => {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    credentials: 'include',
  });

  if (response.status === 401) {
    throw new APIError('Invalid email or password');
  }

  if (!response.ok) {
    const error = await response.json();
    throw new APIError(error.message || 'Login failed');
  }

  const data = await response.json();
  // Store token and redirect to /tasks
  return data;
};
```

---

## POST /api/auth/logout

**Purpose**: Invalidate user session (optional; mainly for server-side cleanup)

**Access**: Authenticated (JWT required in Authorization header)

### Request

```typescript
POST /api/auth/logout
Authorization: Bearer <token>
```

**Headers**:
- `Authorization: Bearer <token>` (required)

**Body**: Empty or optional metadata

### Success Response (200 OK)

```json
{
  "success": true
}
```

**Status**: `200 OK`

### Error Responses

#### 401 Unauthorized - Invalid Token

```json
{
  "error": "unauthorized",
  "message": "Token invalid or expired"
}
```

**Status**: `401 Unauthorized`

### Frontend Implementation Notes

```typescript
export const logout = async () => {
  try {
    await fetch(`${API_URL}/api/auth/logout`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${getToken()}` },
      credentials: 'include',
    });
  } catch (error) {
    // Log but don't throw; user is logging out regardless
    console.warn('Logout failed', error);
  }

  // Client-side: Clear token from cookie and auth state
  clearAuthState();
  redirect('/login');
};
```

---

## JWT Token Structure

### Token Claims

Expected JWT payload structure (decoded):

```json
{
  "sub": "user-123",                    // Subject (user ID)
  "email": "user@example.com",
  "iat": 1704705000,                    // Issued at (Unix timestamp, seconds)
  "exp": 1704708600,                    // Expiration (Unix timestamp, seconds)
  "iss": "todo-app",                    // Issuer (optional)
  "aud": "todo-app"                     // Audience (optional)
}
```

### Token Validation (Frontend)

```typescript
// lib/auth.ts
export const isTokenValid = (token: string): boolean => {
  try {
    const decoded = jwtDecode<TokenClaims>(token);
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp > now;  // Not expired
  } catch {
    return false;
  }
};

export const getTokenExpiresIn = (token: string): number => {
  const decoded = jwtDecode<TokenClaims>(token);
  const now = Math.floor(Date.now() / 1000);
  return Math.max(0, decoded.exp - now);  // Seconds until expiration
};
```

### Token Attachment to Requests

All authenticated endpoints require token in Authorization header:

```typescript
// API request with token
fetch('/api/tasks', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
  },
  credentials: 'include',  // Include cookies
});
```

---

## Authentication Flow Diagram

```
User → [Fill signup form] → POST /api/auth/signup
         ↓
         [Backend: Validate, create user, issue JWT]
         ↓
         ← [200] {user, token, expiresIn}
         ↓
Client: [Store token in cookie, save user to context]
         ↓
         [Redirect to /tasks]
         ↓
         GET /api/tasks (with Authorization: Bearer token)
         ↓
         [Backend: Validate token, return user's tasks]
         ↓
         ← [200] {tasks: [...]}
```

---

## Error Handling Contract

### Standard Error Response Format

All errors follow this format:

```json
{
  "error": "<error_code>",
  "message": "<human_readable_message>"
}
```

**Common Error Codes**:
- `validation_error`: Input validation failed
- `unauthorized`: Missing or invalid authentication
- `forbidden`: User lacks permission
- `not_found`: Resource not found
- `server_error`: Unexpected server error

### Frontend Error Handling

```typescript
// Centralized error handling in api.ts
const handleError = (status: number, error: any) => {
  switch (status) {
    case 400:
      throw new ValidationError(error.message);
    case 401:
      // Clear auth and redirect
      clearAuthState();
      redirect('/login');
      break;
    case 403:
      throw new ForbiddenError(error.message);
    case 404:
      throw new NotFoundError(error.message);
    case 500:
      throw new ServerError('Server error. Please try again.');
    default:
      throw new APIError(error.message || 'Unknown error');
  }
};
```

---

## Testing Checklist

- [ ] Signup with valid email and password → 201 with token
- [ ] Signup with duplicate email → 400 validation error
- [ ] Signup with invalid email → 400 validation error
- [ ] Signup with short password → 400 validation error
- [ ] Login with valid credentials → 200 with token
- [ ] Login with incorrect password → 401 unauthorized
- [ ] Login with non-existent email → 401 unauthorized
- [ ] Token stored in HttpOnly cookie
- [ ] Token attached to all subsequent requests
- [ ] Expired token triggers redirect to login
- [ ] Logout clears token and auth state

---

## References

- @specs/1-frontend-phase-ii/spec.md: Authentication requirements
- JWT Standard: https://tools.ietf.org/html/rfc7519
- HTTP Status Codes: https://httpwg.org/specs/rfc9110.html
