from pydantic import BaseModel, Field
from typing import Optional, List

class YieldPredictionRequest(BaseModel):
    crop: str = Field(..., description="Crop name e.g., Rice, Maize, Cotton, Wheat")
    state: str = Field("Odisha", description="State in India")
    season: str = Field("Kharif", description="Kharif, Rabi, Zaid, Whole Year")
    soil_type: str = Field("Alluvial", description="Soil classification")
    area_ha: float = Field(1.5, description="Farm area in hectares", gt=0)
    annual_rainfall_mm: float = Field(1200.0, description="Annual/seasonal precipitation in mm", ge=0)
    mean_temperature_c: float = Field(27.5, description="Mean temperature in Celsius")
    fertilizer_n_kg_ha: float = Field(90.0, description="Applied Nitrogen kg/ha", ge=0)
    fertilizer_p_kg_ha: float = Field(45.0, description="Applied Phosphorus kg/ha", ge=0)
    fertilizer_k_kg_ha: float = Field(40.0, description="Applied Potassium kg/ha", ge=0)
    irrigation_percent: float = Field(75.0, description="Irrigation coverage / availability percent", ge=0, le=100)

class YieldPredictionResponse(BaseModel):
    success: bool
    crop: str
    state: str
    season: str
    predicted_yield_tons_per_ha: float
    total_estimated_production_tons: float
    confidence_interval_low: float
    confidence_interval_high: float
    unit: str
    benchmarks: dict
    model_version: str
