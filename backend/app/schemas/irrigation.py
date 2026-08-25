from pydantic import BaseModel, Field
from typing import Optional, List

class IrrigationRequest(BaseModel):
    soil_moisture_percent: float = Field(..., description="Current volumetric soil moisture (%)", ge=0, le=100)
    crop: str = Field("Rice", description="Cultivated crop name")
    crop_stage: str = Field("Vegetative", description="Crop growth stage: Initial, Vegetative, Flowering, Grain Filling, Maturity")
    soil_type: str = Field("Clay Loam", description="Soil textural group: Sandy, Sandy Loam, Clay Loam, Clay, Black Soil")
    temperature_c: float = Field(30.0, description="Ambient temperature (°C)")
    humidity_percent: float = Field(70.0, description="Relative humidity (%)")
    solar_radiation_mj_m2: Optional[float] = Field(18.5, description="Daily solar radiation")
    wind_speed_kmh: Optional[float] = Field(10.0, description="Wind speed in km/h")
    rainfall_forecast_24h_mm: float = Field(0.0, description="Forecasted rainfall in next 24 hours (mm)", ge=0)
    rainfall_forecast_48h_mm: float = Field(0.0, description="Forecasted rainfall in next 48 hours (mm)", ge=0)
    irrigation_method: Optional[str] = Field("Drip / Furrow", description="Drip, Sprinkler, Flood / Furrow")

class IrrigationResponse(BaseModel):
    success: bool
    decision: str
    action_code: str
    reason: str
    recommended_water_volume_mm: float
    recommended_duration_minutes: int
    et0_evapotranspiration_mm_day: float
    crop_evapotranspiration_etc_mm_day: float
    crop_coefficient_kc: float
    soil_water_depletion_percent: float
    water_saving_tips: List[str]
    next_check_hours: int
