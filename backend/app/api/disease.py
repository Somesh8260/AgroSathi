from fastapi import APIRouter, HTTPException
from app.schemas.disease import DiseasePredictionRequest, DiseasePredictionResponse
from app.services.disease_service import disease_service

router = APIRouter(prefix="/predict", tags=["Plant Pathology"])

@router.post("/disease", response_model=DiseasePredictionResponse)
def predict_disease(req: DiseasePredictionRequest):
    try:
        return disease_service.predict(req)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
