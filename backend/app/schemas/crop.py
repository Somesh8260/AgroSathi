from pydantic import BaseModel, Field
from typing import List, Optional

class CropPredictionRequest(BaseModel):
    nitrogen: float = Field(..., description="Nitrogen content in soil (kg/ha)", ge=0, le=300)
    phosphorus: float = Field(..., description="Phosphorus content in soil (kg/ha)", ge=0, le=200)
    potassium: float = Field(..., description="Potassium content in soil (kg/ha)", ge=0, le=250)
    temperature: float = Field(..., description="Average ambient temperature (°C)", ge=-10, le=60)
    humidity: float = Field(..., description="Relative humidity (%)", ge=5, le=100)
    ph: float = Field(..., description="Soil pH level", ge=3.0, le=11.0)
    rainfall: float = Field(..., description="Expected/seasonal rainfall (mm)", ge=0, le=1000)
    state: Optional[str] = Field("Odisha", description="State / Region for agro-climatic validation")
    season: Optional[str] = Field("Kharif", description="Current or upcoming season")

class AlternativeCrop(BaseModel):
    crop: str
    confidence: float
    reason: str

class CropPredictionResponse(BaseModel):
    success: bool
    recommended_crop: str
    confidence: float
    scientific_name: str
    crop_category: str
    growing_season: str
    water_requirement: str
    economic_potential: str
    top_alternatives: List[AlternativeCrop]
    agronomic_rationale: str
    model_version: str
