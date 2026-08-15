from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from backend.app.api.v1 import api

app = FastAPI(title="FreelanceLab API")
app.include_router(api.api_router, prefix="/api/v1")

@app.get("/health")
def health_check():
    return {"status": "ok"}

app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")