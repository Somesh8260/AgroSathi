# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException
from app.schemas.advisory import AdvisoryRequest, AdvisoryResponse
from app.services.advisory_service import advisory_service

router = APIRouter(tags=["Agro Advisory"])

@router.post("/advisory", response_model=AdvisoryResponse)
def get_advisory(req: AdvisoryRequest):
    try:
        return advisory_service.generate_advisory(req)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
