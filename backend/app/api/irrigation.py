from fastapi import APIRouter, HTTPException
from app.schemas.irrigation import IrrigationRequest, IrrigationResponse
from app.services.irrigation_service import irrigation_service

router = APIRouter(prefix="/predict", tags=["Irrigation Intelligence"])

@router.post("/irrigation", response_model=IrrigationResponse)
def recommend_irrigation(req: IrrigationRequest):
    try:
        return irrigation_service.recommend(req)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
