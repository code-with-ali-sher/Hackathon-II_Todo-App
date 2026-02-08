# Quickstart Guide: FastAPI Backend for Todo App

## Overview
This guide provides instructions for setting up, running, and testing the FastAPI backend for the Todo application.

## Prerequisites
- Python 3.11 or higher
- pip package manager
- Neon PostgreSQL account and database
- Better Auth configured for the frontend (to obtain JWT secret)

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

If no requirements.txt exists yet, install the core dependencies:
```bash
pip install fastapi sqlmodel pydantic python-multipart uvicorn psycopg2-binary python-jose[cryptography] python-dotenv
```

### 4. Environment Configuration
Create a `.env` file in the backend directory with the following variables:

```env
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/dbname?sslmode=require
BETTER_AUTH_SECRET=your_better_auth_secret_key
```

### 5. Run the Application
```bash
cd backend
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.

## API Testing

### 1. Using Swagger UI
Navigate to `http://localhost:8000/docs` to access the interactive API documentation and test endpoints.

### 2. Manual Testing with curl
First, obtain a valid JWT token from your frontend application (Better Auth).

Then test the endpoints:

#### Get all tasks for a user:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     http://localhost:8000/api/user_abc123/tasks
```

#### Create a new task:
```bash
curl -X POST \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"title":"Test task","description":"This is a test task","completed":false}' \
     http://localhost:8000/api/user_abc123/tasks
```

#### Update a task:
```bash
curl -X PUT \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"title":"Updated test task","description":"This is an updated test task","completed":true}' \
     http://localhost:8000/api/user_abc123/tasks/1
```

#### Toggle task completion:
```bash
curl -X PATCH \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"completed":true}' \
     http://localhost:8000/api/user_abc123/tasks/1/complete
```

## Integration with Frontend
The backend is designed to work seamlessly with the frontend that uses Better Auth. Ensure that:

1. The `BETTER_AUTH_SECRET` in the backend matches the one used in the frontend
2. The frontend sends JWT tokens in the `Authorization: Bearer <token>` header
3. The user ID in the JWT token matches the user ID in the API path

## Troubleshooting

### Common Issues:
- **JWT Validation Errors**: Verify that the `BETTER_AUTH_SECRET` matches between frontend and backend
- **Database Connection Issues**: Check that the `DATABASE_URL` is correctly formatted and accessible
- **CORS Errors**: Ensure the frontend URL is properly configured in the CORS middleware

### Enable Logging:
Add the following to your `.env` file for more detailed logging:
```env
LOG_LEVEL=DEBUG
```

## Running Tests
```bash
cd backend
pytest
```

Or to run with coverage:
```bash
pytest --cov=.
```