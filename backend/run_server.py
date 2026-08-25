import uvicorn
import os
import sys

# Ensure root directory is on path
ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

if __name__ == "__main__":
    print("Starting AgroSathi AI Microservice on http://127.0.0.1:8000 ...")
    uvicorn.run("ai-service.app.main:app", host="127.0.0.1", port=8000, reload=False)
