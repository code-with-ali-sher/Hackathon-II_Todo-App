# Test script to run the server and check if it's accessible
import subprocess
import time
import requests
import sys

def run_server_and_test():
    print("Starting the server...")
    
    # Start the server in a subprocess
    process = subprocess.Popen([
        sys.executable, "-c", 
        "from main import app; import uvicorn; uvicorn.run(app, host='0.0.0.0', port=8000)"
    ], cwd=r"C:\Users\Admin\Desktop\Fullstack-Todo-app\backend")
    
    print(f"Server process started with PID: {process.pid}")
    
    # Wait a few seconds for the server to start
    time.sleep(5)
    
    try:
        # Test if the server is accessible
        response = requests.get("http://localhost:8000/")
        print(f"Server is running! Response: {response.status_code} - {response.text}")
    except requests.exceptions.ConnectionError:
        print("Could not connect to the server. It might not be running properly.")
    except Exception as e:
        print(f"Error connecting to server: {e}")
    
    # Terminate the server process
    process.terminate()
    process.wait()
    print("Server process terminated.")

if __name__ == "__main__":
    run_server_and_test()