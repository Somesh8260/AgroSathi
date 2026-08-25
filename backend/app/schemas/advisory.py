from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class AdvisoryRequest(BaseModel):
    farmer_query: str = Field(..., description="Farmer question or voice transcription")
    crop: Optional[str] = Field("Rice", description="Current crop")
    state: Optional[str] = Field("Odisha", description="State")
    district: Optional[str] = Field("Cuttack", description="District")
    season: Optional[str] = Field("Kharif", description="Current season")
    language: Optional[str] = Field("en", description="Language code: en, hi, or, te, ta, pa, mr, bn")
    soil_data: Optional[Dict[str, Any]] = None
    weather_data: Optional[Dict[str, Any]] = None

class AdvisoryActionItem(BaseModel):
    title: str
    action_type: str
    urgency: str
    description: str

class AdvisoryResponse(BaseModel):
    success: bool
    summary: str
    key_recommendations: List[AdvisoryActionItem]
    organic_regenerative_tips: List[str]
    market_and_scheme_advisory: Optional[str]
    audio_transcript_clean: Optional[str]
    detected_language: str
