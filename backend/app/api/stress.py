from fastapi import APIRouter, HTTPException
from app.schemas.stress import CropStressRequest, CropStressResponse
from app.services.stress_service import stress_service

router = APIRouter(prefix="/predict", tags=["Satellite Stress"])

@router.post("/stress", response_model=CropStressResponse)
def analyze_stress(req: CropStressRequest):
    try:
        return stress_service.analyze(req)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
