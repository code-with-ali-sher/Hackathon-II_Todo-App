from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import Dict
from pydantic import BaseModel
import sys
import os
import hashlib
import secrets

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from database.engine import engine
from auth.jwt_handler import create_access_token, get_current_user_id
from schemas.task import TaskResponse
from services.task_service import get_tasks_for_user
from utils.exceptions import UserMismatchException
from jose import jwt
from datetime import datetime, timedelta
from database.models.model import User


router = APIRouter()


def get_session():
    with Session(engine) as session:
        yield session


class SignupRequest(BaseModel):
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


def hash_password(password: str) -> str:
    """Hash a password with a random salt"""
    salt = secrets.token_hex(16)
    hashed = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt.encode('utf-8'), 100000)
    return f"{salt}${hashed.hex()}"


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plain password against a hashed password"""
    salt, stored_hash = hashed_password.split('$')
    computed_hash = hashlib.pbkdf2_hmac('sha256', plain_password.encode('utf-8'), salt.encode('utf-8'), 100000)
    return computed_hash.hex() == stored_hash


@router.post("/signup")
def signup_user(signup_data: SignupRequest, session: Session = Depends(get_session)):
    """
    Create a new user account.
    """
    # Check if user already exists
    existing_user = session.exec(select(User).where(User.email == signup_data.email)).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Hash the password
    hashed_password = hash_password(signup_data.password)
    
    # Create new user
    user = User(email=signup_data.email, hashed_password=hashed_password)
    session.add(user)
    session.commit()
    session.refresh(user)
    
    return {
        "success": True,
        "message": "User created successfully",
        "user": {
            "id": user.id,
            "email": user.email,
            "created_at": user.created_at.isoformat(),
            "updated_at": user.updated_at.isoformat()
        },
        "token": None  # Frontend will handle login after signup
    }


@router.post("/login")
def login_user(login_data: LoginRequest, session: Session = Depends(get_session)):
    """
    Authenticate user and return JWT token.
    """
    # Find user by email
    user = session.exec(select(User).where(User.email == login_data.email)).first()
    
    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    # Create access token
    access_token = create_access_token(data={"sub": user.id})
    
    return {
        "success": True,
        "message": "Login successful",
        "user": {
            "id": user.id,
            "email": user.email,
            "created_at": user.created_at.isoformat(),
            "updated_at": user.updated_at.isoformat()
        },
        "token": access_token,
        "token_expires_at": ""  # Token expiration is handled by JWT
    }


@router.post("/logout")
def logout_user():
    """
    This endpoint is provided for frontend compatibility.
    Since we're using session-based auth, logout is handled on the frontend.
    """
    return {"success": True, "message": "Logged out successfully"}


@router.get("/me")
def get_current_user(current_user_id: str = Depends(get_current_user_id), session: Session = Depends(get_session)):
    """
    Get the current authenticated user's information.
    """
    # Fetch user details from the database
    user = session.get(User, current_user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "user": {
            "id": user.id,
            "email": user.email,
            "created_at": user.created_at.isoformat(),
            "updated_at": user.updated_at.isoformat()
        }
    }