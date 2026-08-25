from fastapi import APIRouter, HTTPException
from app.schemas.yield_pred import YieldPredictionRequest, YieldPredictionResponse
from app.services.yield_service import yield_service

router = APIRouter(prefix="/predict", tags=["Crop Yield"])

@router.post("/yield", response_model=YieldPredictionResponse)
def predict_yield(req: YieldPredictionRequest):
    try:
        return yield_service.predict(req)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
