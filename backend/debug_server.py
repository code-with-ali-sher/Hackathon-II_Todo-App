from main import app
import uvicorn
import sys
import threading
import time

def check_server():
    """Function to periodically check if the server is running"""
    import requests
    time.sleep(3)  # Wait a bit for server to start
    try:
        response = requests.get("http://127.0.0.1:8000/")
        print(f"Server is running! Response: {response.text}")
    except Exception as e:
        print(f"Server check failed: {e}")

if __name__ == "__main__":
    print("Starting server on port 8000...")
    
    # Start a thread to check if the server is running
    checker_thread = threading.Thread(target=check_server)
    checker_thread.daemon = True
    checker_thread.start()
    
    try:
        uvicorn.run(app, host="127.0.0.1", port=8000, log_level="info")
    except KeyboardInterrupt:
        print("Server stopped by user")
    except Exception as e:
        print(f"Error running server: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)