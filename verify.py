import sys
import os

# Ensure we are in the project root
project_root = os.path.dirname(os.path.abspath(__file__))
backend_path = os.path.join(project_root, 'backend')
if backend_path not in sys.path:
    sys.path.insert(0, backend_path)

print(f"Project root: {project_root}")
print(f"Backend path: {backend_path}")
print(f"Sys path first few: {sys.path[:5]}")

# Now try to import the modules
try:
    from app.core.database import Base, engine
    print("SUCCESS: Imported app.core.database")
except Exception as e:
    print(f"FAILED: Could not import app.core.database: {e}")
    # Let's see what's in the app directory
    app_dir = os.path.join(backend_path, 'app')
    print(f"App directory exists: {os.path.isdir(app_dir)}")
    if os.path.isdir(app_dir):
        print(f"Contents of app: {os.listdir(app_dir)}")
        core_dir = os.path.join(app_dir, 'core')
        print(f"Core directory exists: {os.path.isdir(core_dir)}")
        if os.path.isdir(core_dir):
            print(f"Contents of core: {os.listdir(core_dir)}")
    sys.exit(1)

try:
    from main import app
    print("SUCCESS: Imported main app")
except Exception as e:
    print(f"FAILED: Could not import main app: {e}")
    sys.exit(1)

try:
    from app.simulation.engine import SimulationEngine
    print("SUCCESS: Imported SimulationEngine")
except Exception as e:
    print(f"FAILED: Could not import SimulationEngine: {e}")
    sys.exit(1)

try:
    from app.simulation.tasks.word_tasks import WordTaskGenerator
    print("SUCCESS: Imported WordTaskGenerator")
except Exception as e:
    print(f"FAILED: Could not import WordTaskGenerator: {e}")
    sys.exit(1)

try:
    from app.simulation.tasks.excel_tasks import ExcelTaskGenerator
    print("SUCCESS: Imported ExcelTaskGenerator")
except Exception as e:
    print(f"FAILED: Could not import ExcelTaskGenerator: {e}")
    sys.exit(1)

try:
    from app.models import user, skill, progress
    print("SUCCESS: Imported models")
except Exception as e:
    print(f"FAILED: Could not import models: {e}")
    sys.exit(1)

try:
    from app.api.v1.api import api_router
    print("SUCCESS: Imported API router")
except Exception as e:
    print(f"FAILED: Could not import API router: {e}")
    sys.exit(1)

# Test health endpoint with TestClient
try:
    from fastapi.testclient import TestClient
    client = TestClient(app)
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
    print("SUCCESS: Health endpoint test passed")
except Exception as e:
    print(f"FAILED: Health endpoint test failed: {e}")
    sys.exit(1)

print("\nAll verification tests passed!")