import time
import pytest
from fastapi.testclient import TestClient
from backend.main import app
from backend.auth.jwt_handler import SECRET_KEY, ALGORITHM
from jose import jwt
from datetime import datetime, timedelta


def create_mock_token(user_id: str = "test_user"):
    """Helper function to create a mock JWT token for testing"""
    expire = datetime.utcnow() + timedelta(minutes=30)
    to_encode = {"sub": user_id, "exp": expire.timestamp()}
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def test_response_time_under_500ms():
    """Performance test to ensure response times < 500ms"""
    client = TestClient(app)
    token = create_mock_token("perf_test_user")
    
    # Test various endpoints for performance
    endpoints_to_test = [
        ("GET", f"/api/perf_test_user/tasks"),
        ("POST", f"/api/perf_test_user/tasks", {"title": "Performance test task", "description": "Test", "completed": False}),
    ]
    
    for endpoint in endpoints_to_test:
        method = endpoint[0]
        url = endpoint[1]
        json_data = endpoint[2] if len(endpoint) > 2 else None
        
        # Measure response time
        start_time = time.time()
        
        if method == "GET":
            response = client.get(url, headers={"Authorization": f"Bearer {token}"})
        elif method == "POST":
            response = client.post(url, json=json_data, headers={"Authorization": f"Bearer {token}"})
        
        end_time = time.time()
        response_time_ms = (end_time - start_time) * 1000  # Convert to milliseconds
        
        # Assert that response time is under 500ms
        assert response_time_ms < 500, f"{method} {url} took {response_time_ms:.2f}ms, which is >= 500ms"
        
        # Also check that the request was successful
        if method == "GET":
            assert response.status_code in [200, 404]  # 404 is acceptable for GET when no tasks exist
        elif method == "POST":
            assert response.status_code in [201, 422]  # 422 is acceptable for validation errors


if __name__ == "__main__":
    test_response_time_under_500ms()
    print("Performance test passed: All endpoints responded in under 500ms")