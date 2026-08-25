from pydantic import BaseModel, Field
from typing import Optional, Dict, Any

class FarmerRegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100, description="Farmer's full name")
    email: str = Field(..., min_length=5, max_length=150, description="Farmer's email address")
    password: str = Field(..., min_length=6, description="Account password")
    phone: Optional[str] = Field(None, description="Contact phone / WhatsApp number")
    state: str = Field("Odisha", description="State in India")
    district: str = Field("Cuttack", description="District")
    village: Optional[str] = Field("", description="Village / Taluk name")
    primary_crop: str = Field("Rice", description="Main cultivated crop")
    farm_size_acres: float = Field(2.5, gt=0, description="Farm size in acres")
    soil_type: Optional[str] = Field("Alluvial", description="Primary soil type")
    irrigation_type: Optional[str] = Field("Canal", description="Primary irrigation source")
    farming_practice: Optional[str] = Field("Conventional", description="Farming methodology")
    kisan_id: Optional[str] = Field(None, description="PM-KISAN / Soil Health Card ID")
    preferred_language: Optional[str] = Field("en", description="Preferred Indic language code")

class FarmerLoginRequest(BaseModel):
    email: str = Field(..., min_length=5, description="Farmer email address")
    password: str = Field(..., description="Password")

class FarmerProfileResponse(BaseModel):
    id: str
    full_name: str
    email: str
    phone: Optional[str] = None
    state: str
    district: str
    village: Optional[str] = None
    primary_crop: str
    farm_size_acres: float
    soil_type: Optional[str] = None
    irrigation_type: Optional[str] = None
    farming_practice: Optional[str] = None
    kisan_id: Optional[str] = None
    preferred_language: str
    created_at: str

class AuthResponse(BaseModel):
    success: bool
    message: str
    token: Optional[str] = None
    farmer: Optional[FarmerProfileResponse] = None
    suggest_register: Optional[bool] = False

class UpdateProfileRequest(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    village: Optional[str] = None
    primary_crop: Optional[str] = None
    farm_size_acres: Optional[float] = None
    soil_type: Optional[str] = None
    irrigation_type: Optional[str] = None
    farming_practice: Optional[str] = None
    kisan_id: Optional[str] = None
    preferred_language: Optional[str] = None
