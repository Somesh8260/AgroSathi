import os
import sys
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Ensure ai-service and project root are on python path
AI_SERVICE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ROOT_DIR = os.path.abspath(os.path.join(AI_SERVICE_DIR, ".."))
for p in [AI_SERVICE_DIR, ROOT_DIR]:
    if p not in sys.path:
        sys.path.insert(0, p)

from app.api.crop import router as crop_router
from app.api.yield_pred import router as yield_router
from app.api.disease import router as disease_router
from app.api.soil import router as soil_router
from app.api.irrigation import router as irrigation_router
from app.api.stress import router as stress_router
from app.api.advisory import router as advisory_router
from app.api.auth import router as auth_router

app = FastAPI(
    title="AgroSathi AI Microservice",
    description="High-performance machine learning & agronomic decision intelligence microservice for precision agriculture in India.",
    version="1.0.0"
)

# Enable CORS for Next.js / Node frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(auth_router)
app.include_router(crop_router)
app.include_router(yield_router)
app.include_router(disease_router)
app.include_router(soil_router)
app.include_router(irrigation_router)
app.include_router(stress_router)
app.include_router(advisory_router)

@app.get("/")
def root():
    return {
        "status": "online",
        "service": "AgroSathi AI Prediction Engine",
        "version": "1.0.0",
        "endpoints": [
            "/predict/crop",
            "/predict/yield",
            "/predict/disease",
            "/predict/soil",
            "/predict/irrigation",
            "/predict/stress",
            "/advisory",
            "/docs"
        ]
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "engine": "FastAPI + scikit-learn + PyTorch Engine"}
