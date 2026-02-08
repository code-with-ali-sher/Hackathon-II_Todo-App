from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Import API routes
from api.routes import tasks
from api.routes import auth

# Import database models to ensure they're registered
from database.models.model import User
from database.engine import engine
from sqlmodel import SQLModel

# Create FastAPI app
app = FastAPI(
    title="Todo App Backend",
    description="Backend API for the Todo application",
    version="1.0.0"
)

# Add CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # Additional headers for JWT authentication
    expose_headers=["Access-Control-Allow-Origin"]
)

# Create database tables
@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

# Include API routes
app.include_router(tasks.router, prefix="/api", tags=["tasks"])
app.include_router(auth.router, prefix="/api", tags=["auth"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo App Backend"}