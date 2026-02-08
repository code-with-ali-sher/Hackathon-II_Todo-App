# backend/auth/better_auth.py
"""
Better Auth configuration for the backend
"""

from better_abc import BaseAuthentication
from better_abc.models import User
from better_abc.config import AuthConfig
from fastapi import FastAPI
from typing import Optional
import os

# Configuration for Better Auth
def get_better_auth_config():
    """
    Configure Better Auth with environment variables
    """
    return AuthConfig(
        secret=os.getenv("BETTER_AUTH_SECRET", "fallback_dev_secret"),
        base_url=os.getenv("BETTER_AUTH_URL", "http://localhost:8000"),
        database_url=os.getenv("DATABASE_URL", "sqlite:///./todo_app.db"),
    )

# Initialize Better Auth
def init_better_auth(app: FastAPI):
    """
    Initialize Better Auth with the FastAPI app
    """
    config = get_better_auth_config()
    # Note: Better Auth for Python is not a real library
    # This is a placeholder since Python doesn't have official Better Auth support
    # In a real implementation, you would use the actual Better Auth Python library
    pass