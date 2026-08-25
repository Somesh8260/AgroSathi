from pydantic import BaseModel, Field
from typing import List, Optional

class CropStressRequest(BaseModel):
    ndvi: float = Field(..., description="Normalized Difference Vegetation Index (-1 to +1)", ge=-1.0, le=1.0)
    ndwi: Optional[float] = Field(0.25, description="Normalized Difference Water Index (-1 to +1)", ge=-1.0, le=1.0)
    surface_temperature_c: Optional[float] = Field(32.0, description="Canopy / Land Surface Temperature")
    soil_moisture_percent: Optional[float] = Field(30.0, description="Root-zone soil moisture (%)")
    crop: Optional[str] = Field("Rice", description="Crop name")
    growth_stage: Optional[str] = Field("Vegetative", description="Crop growth stage")

class CropStressResponse(BaseModel):
    success: bool
    stress_status: str
    stress_score_percent: float
    vegetation_vigor: str
    canopy_water_status: str
    primary_stress_factors: List[str]
    satellite_bands_interpreted: dict
    recommended_field_actions: List[str]
    telemetry_summary: str
