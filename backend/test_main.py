import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine
from sqlmodel.pool import StaticPool
from backend.main import app
from backend.database.models.task import Task
from backend.auth.jwt_handler import SECRET_KEY, ALGORITHM
from jose import jwt
from datetime import datetime, timedelta


# Create a test database engine
@pytest.fixture(name="engine")
def engine_fixture():
    engine = create_engine(
        "sqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(engine)
    yield engine


@pytest.fixture(name="session")
def session_fixture(engine):
    with Session(engine) as session:
        yield session


@pytest.fixture(name="client")
def client_fixture():
    client = TestClient(app)
    yield client


def create_mock_token(user_id: str = "test_user"):
    """Helper function to create a mock JWT token for testing"""
    expire = datetime.utcnow() + timedelta(minutes=30)
    to_encode = {"sub": user_id, "exp": expire.timestamp()}
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def test_task_creation_with_valid_inputs(client, session):
    """Test task creation with valid inputs"""
    token = create_mock_token("user_123")
    
    response = client.post(
        "/api/user_123/tasks",
        json={"title": "Test task", "description": "Test description", "completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test task"
    assert data["description"] == "Test description"
    assert data["completed"] is False
    assert data["user_id"] == "user_123"


def test_task_creation_with_invalid_title_length(client, session):
    """Test task creation with invalid title length"""
    token = create_mock_token("user_123")
    
    # Create a title longer than 200 characters
    long_title = "a" * 201
    
    response = client.post(
        "/api/user_123/tasks",
        json={"title": long_title, "description": "Test description", "completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 422


def test_retrieving_users_tasks(client, session):
    """Test retrieving user's tasks"""
    token = create_mock_token("user_123")
    
    # Create a task first
    response = client.post(
        "/api/user_123/tasks",
        json={"title": "Test task", "description": "Test description", "completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 201
    
    # Retrieve tasks
    response = client.get("/api/user_123/tasks", headers={"Authorization": f"Bearer {token}"})
    
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == "Test task"


def test_updating_task_details(client, session):
    """Test updating task details"""
    token = create_mock_token("user_123")
    
    # Create a task first
    response = client.post(
        "/api/user_123/tasks",
        json={"title": "Original task", "description": "Original description", "completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 201
    task_id = response.json()["id"]
    
    # Update the task
    response = client.put(
        f"/api/user_123/tasks/{task_id}",
        json={"title": "Updated task", "description": "Updated description", "completed": True},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Updated task"
    assert data["description"] == "Updated description"
    assert data["completed"] is True


def test_deleting_a_task(client, session):
    """Test deleting a task"""
    token = create_mock_token("user_123")
    
    # Create a task first
    response = client.post(
        "/api/user_123/tasks",
        json={"title": "Task to delete", "description": "Description", "completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 201
    task_id = response.json()["id"]
    
    # Delete the task
    response = client.delete(f"/api/user_123/tasks/{task_id}", headers={"Authorization": f"Bearer {token}"})
    
    assert response.status_code == 204
    
    # Verify the task is gone
    response = client.get(f"/api/user_123/tasks/{task_id}", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 404


def test_toggling_task_completion_status(client, session):
    """Test toggling task completion status"""
    token = create_mock_token("user_123")
    
    # Create a task first
    response = client.post(
        "/api/user_123/tasks",
        json={"title": "Test task", "description": "Test description", "completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 201
    task_id = response.json()["id"]
    
    # Toggle completion to True
    response = client.patch(
        f"/api/user_123/tasks/{task_id}/complete",
        json={"completed": True},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["completed"] is True
    
    # Toggle completion back to False
    response = client.patch(
        f"/api/user_123/tasks/{task_id}/complete",
        json={"completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["completed"] is False


def test_completion_status_persistence(client, session):
    """Test completion status persistence"""
    token = create_mock_token("user_123")
    
    # Create a task first
    response = client.post(
        "/api/user_123/tasks",
        json={"title": "Test task", "description": "Test description", "completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 201
    task_id = response.json()["id"]
    
    # Toggle completion to True
    response = client.patch(
        f"/api/user_123/tasks/{task_id}/complete",
        json={"completed": True},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["completed"] is True
    
    # Retrieve the task again to verify persistence
    response = client.get(f"/api/user_123/tasks/{task_id}", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    data = response.json()
    assert data["completed"] is True


def test_user_isolation(client, session):
    """Test user isolation - ensure users can't access others' tasks"""
    token_user1 = create_mock_token("user_123")
    token_user2 = create_mock_token("user_456")
    
    # User 1 creates a task
    response = client.post(
        "/api/user_123/tasks",
        json={"title": "User 1 task", "description": "Description", "completed": False},
        headers={"Authorization": f"Bearer {token_user1}"}
    )
    
    assert response.status_code == 201
    task_id = response.json()["id"]
    
    # User 2 tries to access User 1's task (should fail)
    response = client.get(f"/api/user_123/tasks/{task_id}", headers={"Authorization": f"Bearer {token_user2}"})
    assert response.status_code == 403  # Forbidden due to user mismatch


def test_jwt_validation_with_invalid_token(client, session):
    """Test JWT validation with invalid token"""
    # Try with an invalid token
    response = client.get("/api/user_123/tasks", headers={"Authorization": "Bearer invalid_token"})
    
    assert response.status_code == 401