from fastapi import APIRouter, HTTPException
from app.schemas.crop import CropPredictionRequest, CropPredictionResponse
from app.services.crop_service import crop_service

router = APIRouter(prefix="/predict", tags=["Crop Suitability"])

@router.post("/crop", response_model=CropPredictionResponse)
def predict_crop(req: CropPredictionRequest):
    try:
        return crop_service.predict(req)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
