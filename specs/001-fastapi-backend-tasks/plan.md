# Implementation Plan: FastAPI Backend for Todo App

**Branch**: `001-fastapi-backend-tasks` | **Date**: 2026-01-25 | **Spec**: [link to spec.md]
**Input**: Feature specification from `/specs/001-fastapi-backend-tasks/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This plan outlines the implementation of a complete backend for the Phase II Todo Full-Stack application using FastAPI, SQLModel, Neon PostgreSQL, and JWT Authentication. The backend will provide secure CRUD operations for todo tasks with proper user isolation, following the specifications in @specs/features/task-crud.md, @specs/features/authentication.md, @specs/api/rest-endpoints.md, and @specs/database/schema.md.

## Technical Context

**Language/Version**: Python 3.11
**Primary Dependencies**: FastAPI, SQLModel, PyJWT, python-multipart, uvicorn
**Storage**: Neon Serverless PostgreSQL database
**Testing**: pytest with FastAPI test client
**Target Platform**: Linux server (deployable to cloud platforms)
**Project Type**: Web application backend
**Performance Goals**: <500ms response time for all endpoints, 99% uptime
**Constraints**: JWT token validation, user isolation, proper error handling
**Scale/Scope**: Individual user task management with secure authentication

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Based on the project constitution (though not fully defined in the template), the following considerations apply:
- All functionality will be testable through API endpoints
- Security will be prioritized with proper JWT validation
- Error handling will follow standard HTTP status codes
- Code will be modular and maintainable

## Project Structure

### Documentation (this feature)

```text
specs/001-fastapi-backend-tasks/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── main.py                 # FastAPI application entry point
├── config/
│   ├── __init__.py
│   └── settings.py         # Environment variables and configuration
├── database/
│   ├── __init__.py
│   ├── engine.py           # Database engine and session setup
│   └── models/
│       ├── __init__.py
│       └── task.py         # Task model definition
├── auth/
│   ├── __init__.py
│   └── jwt_handler.py      # JWT validation and user extraction
├── api/
│   ├── __init__.py
│   └── routes/
│       ├── __init__.py
│       └── tasks.py        # Task-related API endpoints
├── schemas/
│   ├── __init__.py
│   └── task.py             # Pydantic schemas for request/response validation
├── services/
│   ├── __init__.py
│   └── task_service.py     # Business logic for task operations
└── utils/
    ├── __init__.py
    └── exceptions.py       # Custom exception handlers
```

**Structure Decision**: Web application backend structure selected with modular organization separating concerns into config, database, auth, api, schemas, services, and utils modules.

## Phase-by-Phase Implementation Plan

### Phase 1: Backend Project Scaffolding
- Initialize FastAPI application in main.py
- Set up project structure with proper modules
- Configure environment variables for database URL and JWT secret
- Implement CORS middleware for frontend integration (http://localhost:3000)
- Set up basic logging configuration

### Phase 2: Database Layer
- Configure Neon PostgreSQL connection using SQLModel
- Implement database engine and session management
- Create Task model following @specs/database/schema.md specifications
- Implement automatic timestamping for created_at and updated_at
- Set up foreign key relationship to user_id

### Phase 3: Authentication & Security
- Implement JWT token verification using PyJWT
- Create middleware to extract and validate tokens from Authorization header
- Implement user identity extraction from JWT payload
- Handle authentication failures with appropriate HTTP 401/403 responses
- Ensure user_id in URL matches user_id in JWT token

### Phase 4: API Contracts
- Define Pydantic schemas for all request/response objects
- Implement validation rules per @specs/features/task-crud.md
- Create standardized error response format
- Define all endpoint signatures per @specs/api/rest-endpoints.md

### Phase 5: Task CRUD Routes
- Implement GET /api/{user_id}/tasks endpoint
- Implement POST /api/{user_id}/tasks endpoint
- Implement GET /api/{user_id}/tasks/{id} endpoint
- Implement PUT /api/{user_id}/tasks/{id} endpoint
- Implement DELETE /api/{user_id}/tasks/{id} endpoint
- Implement PATCH /api/{user_id}/tasks/{id}/complete endpoint
- Add proper ownership validation to each endpoint

### Phase 6: Integration Layer
- Ensure compatibility with frontend JWT tokens from Better Auth
- Validate response shapes match frontend expectations
- Test API client compatibility with /lib/api.ts
- Implement proper HTTP status codes per @specs/api/rest-endpoints.md

### Phase 7: Error Handling & Stability
- Implement database error handling with graceful fallbacks
- Create proper validation error responses
- Add comprehensive exception handling
- Ensure consistent HTTP status codes across all endpoints

### Phase 8: Final Review & Readiness
- Verify compliance with all specifications
- Conduct security validation for user isolation
- Test integration readiness with frontend
- Prepare for production deployment

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| JWT Validation Middleware | Required for security compliance | Direct token parsing would be less secure and reusable |
| Separate Service Layer | Required for business logic separation | Direct DB queries in endpoints would violate clean architecture |
