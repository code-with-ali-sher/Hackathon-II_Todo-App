from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import List

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from database.engine import engine
from auth.jwt_handler import get_current_user_id
from schemas.task import TaskCreate, TaskResponse, TaskToggleComplete, TaskUpdate
from services.task_service import create_task, get_tasks_for_user, get_task_by_id, update_task, delete_task, toggle_task_completion
from utils.exceptions import TaskNotFoundException, UserMismatchException

router = APIRouter()

def get_session():
    with Session(engine) as session:
        yield session


@router.post("/{user_id}/tasks", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_new_task(
    user_id: str,
    task_in: TaskCreate,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the specified user.
    """
    # Verify that the user_id in the URL matches the user_id in the JWT token
    if user_id != current_user_id:
        raise UserMismatchException()
    
    # Validate title length (1-200 characters)
    if len(task_in.title) < 1 or len(task_in.title) > 200:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Title must be between 1 and 200 characters"
        )
    
    # Validate description length (max 1000 characters)
    if task_in.description and len(task_in.description) > 1000:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Description must not exceed 1000 characters"
        )
    
    # Create the task
    task = create_task(session=session, task_in=task_in, user_id=user_id)
    return task


@router.get("/{user_id}/tasks", response_model=List[TaskResponse])
def read_tasks(
    user_id: str,
    completed: bool = None,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """
    Retrieve all tasks for the specified user.
    Optionally filter by completion status.
    """
    # Verify that the user_id in the URL matches the user_id in the JWT token
    if user_id != current_user_id:
        raise UserMismatchException()
    
    tasks = get_tasks_for_user(session=session, user_id=user_id, completed=completed)
    return tasks


@router.get("/{user_id}/tasks/{task_id}", response_model=TaskResponse)
def read_task(
    user_id: str,
    task_id: int,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """
    Retrieve a specific task by ID for the specified user.
    """
    # Verify that the user_id in the URL matches the user_id in the JWT token
    if user_id != current_user_id:
        raise UserMismatchException()
    
    task = get_task_by_id(session=session, task_id=task_id, user_id=user_id)
    if not task:
        raise TaskNotFoundException(task_id)
    
    return task


@router.put("/{user_id}/tasks/{task_id}", response_model=TaskResponse)
def update_existing_task(
    user_id: str,
    task_id: int,
    task_update: TaskUpdate,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """
    Update an existing task for the specified user.
    """
    # Verify that the user_id in the URL matches the user_id in the JWT token
    if user_id != current_user_id:
        raise UserMismatchException()
    
    task = get_task_by_id(session=session, task_id=task_id, user_id=user_id)
    if not task:
        raise TaskNotFoundException(task_id)
    
    # Validate title length if provided (1-200 characters)
    if task_update.title is not None and (len(task_update.title) < 1 or len(task_update.title) > 200):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Title must be between 1 and 200 characters"
        )
    
    # Validate description length if provided (max 1000 characters)
    if task_update.description is not None and len(task_update.description) > 1000:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Description must not exceed 1000 characters"
        )
    
    updated_task = update_task(session=session, task=task, task_in=task_update)
    return updated_task


@router.delete("/{user_id}/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_existing_task(
    user_id: str,
    task_id: int,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """
    Delete an existing task for the specified user.
    """
    # Verify that the user_id in the URL matches the user_id in the JWT token
    if user_id != current_user_id:
        raise UserMismatchException()
    
    task = get_task_by_id(session=session, task_id=task_id, user_id=user_id)
    if not task:
        raise TaskNotFoundException(task_id)
    
    delete_task(session=session, task=task)
    return


@router.patch("/{user_id}/tasks/{task_id}/complete", response_model=TaskResponse)
def toggle_task_completion(
    user_id: str,
    task_id: int,
    task_completion: TaskToggleComplete,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a task for the specified user.
    """
    # Verify that the user_id in the URL matches the user_id in the JWT token
    if user_id != current_user_id:
        raise UserMismatchException()
    
    task = get_task_by_id(session=session, task_id=task_id, user_id=user_id)
    if not task:
        raise TaskNotFoundException(task_id)
    
    updated_task = toggle_task_completion(session=session, task=task, completed=task_completion.completed)
    return updated_task