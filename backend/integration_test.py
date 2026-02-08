"""
Final integration test to verify the backend works with frontend API client expectations.
This test simulates the kind of requests that would come from the frontend.
"""

import pytest
from fastapi.testclient import TestClient
from backend.main import app
from backend.auth.jwt_handler import SECRET_KEY, ALGORITHM
from jose import jwt
from datetime import datetime, timedelta


def create_mock_token(user_id: str = "integration_test_user"):
    """Helper function to create a mock JWT token for testing"""
    expire = datetime.utcnow() + timedelta(minutes=30)
    to_encode = {"sub": user_id, "exp": expire.timestamp()}
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def test_full_integration_flow():
    """Test the complete integration flow that mimics frontend usage"""
    client = TestClient(app)
    token = create_mock_token("integration_test_user")
    
    # Step 1: Create a new task (similar to what frontend would do)
    response = client.post(
        "/api/integration_test_user/tasks",
        json={
            "title": "Integration test task",
            "description": "This task is created during integration testing",
            "completed": False
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    
    # Verify task creation
    assert response.status_code == 201, f"Expected 201, got {response.status_code}: {response.text}"
    created_task = response.json()
    assert created_task["title"] == "Integration test task"
    assert created_task["description"] == "This task is created during integration testing"
    assert created_task["completed"] is False
    assert created_task["user_id"] == "integration_test_user"
    task_id = created_task["id"]
    
    # Step 2: Retrieve the task (similar to what frontend would do when loading tasks)
    response = client.get(
        f"/api/integration_test_user/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    retrieved_task = response.json()
    assert retrieved_task["id"] == task_id
    assert retrieved_task["title"] == "Integration test task"
    
    # Step 3: Update the task (similar to what frontend would do when editing)
    response = client.put(
        f"/api/integration_test_user/tasks/{task_id}",
        json={
            "title": "Updated integration test task",
            "description": "Updated description during integration test",
            "completed": True
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    updated_task = response.json()
    assert updated_task["title"] == "Updated integration test task"
    assert updated_task["description"] == "Updated description during integration test"
    assert updated_task["completed"] is True
    
    # Step 4: Toggle completion status (specific to this app's functionality)
    response = client.patch(
        f"/api/integration_test_user/tasks/{task_id}/complete",
        json={"completed": False},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    toggled_task = response.json()
    assert toggled_task["completed"] is False
    
    # Step 5: Get all tasks for the user (similar to what frontend would do when loading task list)
    response = client.get(
        "/api/integration_test_user/tasks",
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    all_tasks = response.json()
    assert len(all_tasks) >= 1  # Should have at least the task we created
    
    # Step 6: Delete the task (cleanup, similar to what frontend would do)
    response = client.delete(
        f"/api/integration_test_user/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 204, f"Expected 204, got {response.status_code}: {response.text}"
    
    # Verify the task was deleted
    response = client.get(
        f"/api/integration_test_user/tasks/{task_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    
    assert response.status_code == 404, f"Expected 404 after deletion, got {response.status_code}"
    
    print("All integration tests passed successfully!")


if __name__ == "__main__":
    test_full_integration_flow()