from fastapi import APIRouter, HTTPException, Header, Depends
from typing import Optional
from app.schemas.auth import (
    FarmerRegisterRequest,
    FarmerLoginRequest,
    AuthResponse,
    FarmerProfileResponse,
    UpdateProfileRequest,
)
from app.services.auth_service import auth_service

router = APIRouter(prefix="/auth", tags=["Farmer Authentication & Profiles"])

def get_token(authorization: Optional[str] = Header(None)) -> str:
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing Authorization header")
    if authorization.startswith("Bearer "):
        return authorization.split(" ")[1]
    return authorization

@router.post("/register", response_model=AuthResponse)
def register_farmer(req: FarmerRegisterRequest):
    try:
        res = auth_service.register(req)
        if not res.success:
            raise HTTPException(status_code=400, detail=res.message)
        return res
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Registration failed: {str(e)}")

@router.post("/login", response_model=AuthResponse)
def login_farmer(req: FarmerLoginRequest):
    try:
        res = auth_service.login(req)
        if not res.success:
            if res.suggest_register:
                # 404 with custom payload signaling to frontend that registration is suggested
                raise HTTPException(status_code=404, detail=res.message)
            raise HTTPException(status_code=401, detail=res.message)
        return res
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Login failed: {str(e)}")

@router.get("/me", response_model=FarmerProfileResponse)
def get_current_user(token: str = Depends(get_token)):
    farmer = auth_service.get_current_farmer(token)
    if not farmer:
        raise HTTPException(status_code=401, detail="Invalid or expired session token")
    return farmer

@router.put("/profile", response_model=FarmerProfileResponse)
def update_profile(req: UpdateProfileRequest, token: str = Depends(get_token)):
    farmer = auth_service.get_current_farmer(token)
    if not farmer:
        raise HTTPException(status_code=401, detail="Invalid or expired session token")
    
    updated = auth_service.update_profile(farmer.id, req)
    if not updated:
        raise HTTPException(status_code=400, detail="Failed to update profile")
    return updated
