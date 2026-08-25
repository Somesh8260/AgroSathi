from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class SoilHealthRequest(BaseModel):
    nitrogen_kg_ha: float = Field(..., description="Available Nitrogen in kg/ha", ge=0, le=1000)
    phosphorus_kg_ha: float = Field(..., description="Available Phosphorus in kg/ha", ge=0, le=500)
    potassium_kg_ha: float = Field(..., description="Available Potassium in kg/ha", ge=0, le=800)
    organic_carbon_percent: float = Field(..., description="Organic Carbon percentage", ge=0.0, le=10.0)
    ph: float = Field(..., description="Soil pH", ge=3.0, le=11.0)
    electrical_conductivity_ds_m: Optional[float] = Field(0.65, description="Electrical Conductivity dS/m")
    moisture_percent: Optional[float] = Field(35.0, description="Soil moisture percentage")
    soil_type: Optional[str] = Field("Alluvial", description="Soil textural classification")

class NutrientAssessment(BaseModel):
    status: str
    measured: float
    unit: str
    optimal_range: str
    adjustment_factor: float
    advice: str

class SoilHealthResponse(BaseModel):
    success: bool
    soil_health_score: int
    health_status: str
    soil_texture: str
    ph_classification: str
    ph_remedy: Optional[str]
    macro_nutrients: Dict[str, NutrientAssessment]
    deficiencies: List[str]
    excesses: List[str]
    fertilizer_plan: Dict[str, Any]
    organic_soil_building_recipe: List[str]
    icar_benchmark_standard: str
