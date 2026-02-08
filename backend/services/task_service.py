from typing import List, Optional
from sqlmodel import Session, select
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from database.models.task import Task
from schemas.task import TaskCreate, TaskUpdate
from datetime import datetime


def create_task(*, session: Session, task_in: TaskCreate, user_id: str) -> Task:
    """
    Create a new task for the given user.
    
    Args:
        session: Database session
        task_in: Task creation data
        user_id: ID of the user creating the task
        
    Returns:
        Task: The created task object
    """
    task = Task.from_orm(task_in)
    task.user_id = user_id
    
    session.add(task)
    session.commit()
    session.refresh(task)
    
    return task


def get_tasks_for_user(*, session: Session, user_id: str, completed: Optional[bool] = None) -> List[Task]:
    """
    Retrieve all tasks for a specific user, optionally filtered by completion status.
    
    Args:
        session: Database session
        user_id: ID of the user whose tasks to retrieve
        completed: Optional filter for completion status
        
    Returns:
        List[Task]: List of tasks for the user
    """
    query = select(Task).where(Task.user_id == user_id)
    
    if completed is not None:
        query = query.where(Task.completed == completed)
    
    tasks = session.exec(query).all()
    return tasks


def get_task_by_id(*, session: Session, task_id: int, user_id: str) -> Optional[Task]:
    """
    Retrieve a specific task by its ID for a specific user.
    
    Args:
        session: Database session
        task_id: ID of the task to retrieve
        user_id: ID of the user who owns the task
        
    Returns:
        Task or None: The task if found and owned by the user, None otherwise
    """
    query = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    task = session.exec(query).first()
    return task


def update_task(*, session: Session, task: Task, task_in: TaskUpdate) -> Task:
    """
    Update an existing task with new values.
    
    Args:
        session: Database session
        task: Task object to update
        task_in: Update data
        
    Returns:
        Task: The updated task object
    """
    update_data = task_in.dict(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(task, field, value)
    
    task.updated_at = datetime.utcnow()
    
    session.add(task)
    session.commit()
    session.refresh(task)
    
    return task


def delete_task(*, session: Session, task: Task) -> bool:
    """
    Delete a task from the database.
    
    Args:
        session: Database session
        task: Task object to delete
        
    Returns:
        bool: True if deletion was successful
    """
    session.delete(task)
    session.commit()
    
    return True


def toggle_task_completion(*, session: Session, task: Task, completed: bool) -> Task:
    """
    Toggle the completion status of a task.
    
    Args:
        session: Database session
        task: Task object to update
        completed: New completion status
        
    Returns:
        Task: The updated task object
    """
    task.completed = completed
    task.updated_at = datetime.utcnow()
    
    session.add(task)
    session.commit()
    session.refresh(task)
    
    return task