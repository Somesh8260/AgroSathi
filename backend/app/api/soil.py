from fastapi import APIRouter, HTTPException
from app.schemas.soil import SoilHealthRequest, SoilHealthResponse
from app.services.soil_service import soil_service

router = APIRouter(prefix="/predict", tags=["Soil Health"])

@router.post("/soil", response_model=SoilHealthResponse)
def analyze_soil(req: SoilHealthRequest):
    try:
        return soil_service.analyze(req)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
