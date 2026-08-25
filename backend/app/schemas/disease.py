from pydantic import BaseModel, Field
from typing import List, Optional

class DiseasePredictionRequest(BaseModel):
    crop_hint: Optional[str] = Field("Tomato", description="Crop hint or auto-detected crop")
    image_base64: Optional[str] = Field(None, description="Base64 encoded leaf image")
    state: Optional[str] = Field("Odisha", description="State location")
    language: Optional[str] = Field("en", description="Language code")

class DiseasePredictionResponse(BaseModel):
    success: bool
    crop_name: str
    disease_name: str
    scientific_name: str
    pathogen_type: str
    confidence_score: float
    severity: str
    affected_area_percent: float
    symptoms: List[str]
    causes: List[str]
    biological_organic_control: List[str]
    chemical_control_safe: List[str]
    preventive_measures: List[str]
    warning_note: str
    disclaimer: str
    model_version: str
