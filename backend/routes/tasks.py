from fastapi import APIRouter, Depends, Query
from typing import List, Optional
from sqlmodel import Session, select
from datetime import datetime
from db import get_session
from models import Task, TaskResponse, TaskCreate, TaskUpdate
from auth.jwt import get_current_user
from exceptions import UnauthorizedAccessException

router = APIRouter(prefix="/api/{user_id}", tags=["tasks"])


@router.get("/tasks", response_model=List[TaskResponse])
def get_tasks(
    user_id: str,
    status: Optional[str] = Query(None, regex="^(all|pending|completed)$"),
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get all tasks for the authenticated user.
    Optionally filter by status: 'pending', 'completed', or 'all'
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != current_user:
        raise UnauthorizedAccessException()

    # Build query based on status filter
    query = select(Task).where(Task.user_id == user_id)

    if status and status != "all":
        if status == "pending":
            query = query.where(Task.completed == False)
        elif status == "completed":
            query = query.where(Task.completed == True)

    # Execute query and return results
    tasks = session.exec(query).all()
    return tasks


@router.post("/tasks", response_model=TaskResponse)
def create_task(
    user_id: str,
    task_create: TaskCreate,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the authenticated user.
    Validates that the requested user_id matches the authenticated user.
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != current_user:
        raise UnauthorizedAccessException()

    # Validate title length (1-200 characters) - this is handled by the Pydantic model
    if len(task_create.title) < 1 or len(task_create.title) > 200:
        from ..exceptions import ValidationErrorException
        raise ValidationErrorException("Title must be between 1 and 200 characters")

    # Create the task with the authenticated user_id
    task = Task(
        title=task_create.title,
        description=task_create.description,
        user_id=user_id,
        completed=task_create.completed if hasattr(task_create, 'completed') else False
    )

    session.add(task)
    session.commit()
    session.refresh(task)

    return task


@router.get("/tasks/{task_id}", response_model=TaskResponse)
def get_task(
    user_id: str,
    task_id: int,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get a specific task by ID for the authenticated user.
    Verifies that the task belongs to the authenticated user.
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != current_user:
        raise UnauthorizedAccessException()

    # Query for the specific task belonging to the user
    statement = select(Task).where(Task.id == task_id).where(Task.user_id == user_id)
    task = session.exec(statement).first()

    if not task:
        from ..exceptions import TaskNotFoundException
        raise TaskNotFoundException(task_id)

    return task


@router.put("/tasks/{task_id}", response_model=TaskResponse)
def update_task(
    user_id: str,
    task_id: int,
    task_update: TaskUpdate,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update a specific task by ID for the authenticated user.
    Verifies that the task belongs to the authenticated user.
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != current_user:
        raise UnauthorizedAccessException()

    # Query for the specific task belonging to the user
    statement = select(Task).where(Task.id == task_id).where(Task.user_id == user_id)
    task = session.exec(statement).first()

    if not task:
        from ..exceptions import TaskNotFoundException
        raise TaskNotFoundException(task_id)

    # Update the task with provided values
    update_data = task_update.dict(exclude_unset=True)

    # Prevent changing the user_id
    if "user_id" in update_data:
        del update_data["user_id"]

    for field, value in update_data.items():
        setattr(task, field, value)

    # Update the updated_at timestamp
    task.updated_at = datetime.utcnow()

    session.add(task)
    session.commit()
    session.refresh(task)

    return task


@router.delete("/tasks/{task_id}")
def delete_task(
    user_id: str,
    task_id: int,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a specific task by ID for the authenticated user.
    Verifies that the task belongs to the authenticated user.
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != current_user:
        raise UnauthorizedAccessException()

    # Query for the specific task belonging to the user
    statement = select(Task).where(Task.id == task_id).where(Task.user_id == user_id)
    task = session.exec(statement).first()

    if not task:
        from ..exceptions import TaskNotFoundException
        raise TaskNotFoundException(task_id)

    session.delete(task)
    session.commit()

    return {"message": f"Task with id {task_id} deleted successfully"}


@router.patch("/tasks/{task_id}/complete", response_model=TaskResponse)
def toggle_task_completion(
    user_id: str,
    task_id: int,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a specific task by ID for the authenticated user.
    Verifies that the task belongs to the authenticated user.
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != current_user:
        raise UnauthorizedAccessException()

    # Query for the specific task belonging to the user
    statement = select(Task).where(Task.id == task_id).where(Task.user_id == user_id)
    task = session.exec(statement).first()

    if not task:
        from ..exceptions import TaskNotFoundException
        raise TaskNotFoundException(task_id)

    # Toggle the completion status
    task.completed = not task.completed
    task.updated_at = datetime.utcnow()

    session.add(task)
    session.commit()
    session.refresh(task)

    return task