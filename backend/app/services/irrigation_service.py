import math
from app.schemas.irrigation import IrrigationRequest, IrrigationResponse

KC_TABLE = {
    "rice": {"initial": 1.05, "vegetative": 1.15, "flowering": 1.20, "maturity": 0.90},
    "maize": {"initial": 0.40, "vegetative": 0.80, "flowering": 1.15, "maturity": 0.70},
    "wheat": {"initial": 0.35, "vegetative": 0.75, "flowering": 1.15, "maturity": 0.45},
    "cotton": {"initial": 0.45, "vegetative": 0.75, "flowering": 1.15, "maturity": 0.65},
    "tomato": {"initial": 0.60, "vegetative": 0.85, "flowering": 1.15, "maturity": 0.80},
    "potato": {"initial": 0.50, "vegetative": 0.75, "flowering": 1.15, "maturity": 0.75},
    "pulses": {"initial": 0.40, "vegetative": 0.70, "flowering": 1.05, "maturity": 0.55}
}

class IrrigationService:
    def recommend(self, req: IrrigationRequest) -> IrrigationResponse:
        crop_key = req.crop.lower()
        stage_key = req.crop_stage.lower()
        if stage_key not in ["initial", "vegetative", "flowering", "maturity"]:
            stage_key = "vegetative"

        kc_lookup = KC_TABLE.get(crop_key, KC_TABLE.get("maize"))
        kc = kc_lookup.get(stage_key, 0.85)

        et0 = round(0.0135 * (req.temperature_c + 17.8) * (req.solar_radiation_mj_m2 or 18.5) * (1.0 - req.humidity_percent / 150.0), 2)
        et0 = max(2.5, min(8.5, et0))
        etc = round(et0 * kc, 2)

        soil_type_lower = req.soil_type.lower()
        if "sandy" in soil_type_lower:
            field_capacity = 18.0
            wilting_point = 8.0
        elif "clay" in soil_type_lower or "black" in soil_type_lower:
            field_capacity = 42.0
            wilting_point = 22.0
        else:
            field_capacity = 32.0
            wilting_point = 14.0

        available_water = field_capacity - wilting_point
        current_available = max(0.0, req.soil_moisture_percent - wilting_point)
        depletion_pct = round(max(0.0, min(100.0, (1.0 - current_available / available_water) * 100.0)), 1)

        total_forecast_rain = req.rainfall_forecast_24h_mm + (req.rainfall_forecast_48h_mm * 0.5)

        if total_forecast_rain >= 25.0:
            decision = "HOLD / DELAY IRRIGATION"
            action_code = "DELAY_RAIN_EXPECTED"
            reason = f"Upcoming rain of {req.rainfall_forecast_24h_mm:.0f}mm in 24h will naturally replenish root zone. Irrigating now causes nutrient leaching and waterlogging."
            rec_water_mm = 0.0
            rec_duration_mins = 0
            next_check = 24
        elif req.soil_moisture_percent >= (field_capacity * 0.85):
            decision = "NO IRRIGATION NEEDED"
            action_code = "OPTIMAL_MOISTURE"
            reason = f"Soil moisture ({req.soil_moisture_percent}%) is well within root comfort zone (Field capacity {field_capacity}%)."
            rec_water_mm = 0.0
            rec_duration_mins = 0
            next_check = 48
        elif depletion_pct >= 50.0:
            decision = "IRRIGATE NOW (HIGH PRIORITY)"
            action_code = "IRRIGATE_NOW"
            deficit_mm = round((field_capacity - req.soil_moisture_percent) * 0.8, 1)
            rec_water_mm = max(15.0, deficit_mm)
            rec_duration_mins = int(rec_water_mm * 4.5)
            reason = f"Soil moisture depletion has reached {depletion_pct}%, exceeding the 50% critical threshold for {req.crop} at {req.crop_stage} stage."
            next_check = 12
        else:
            decision = "LIGHT IRRIGATION / PULSE"
            action_code = "LIGHT_IRRIGATION"
            rec_water_mm = round(etc * 1.5, 1)
            rec_duration_mins = int(rec_water_mm * 3.5)
            reason = f"Moderate moisture depletion ({depletion_pct}%). Light pulse irrigation preserves stomatal conductance under {req.temperature_c}°C ambient temperature."
            next_check = 24

        tips = [
            "Irrigate in early morning (before 8:30 AM) or evening (after 5:00 PM) to minimize evaporative losses by up to 28%.",
            "Apply straw / biomass mulching around crop rows to retain soil moisture and reduce irrigation frequency.",
            "Use tensiometers or soil moisture probes at 15cm and 30cm depths to prevent over-watering."
        ]

        return IrrigationResponse(
            success=True,
            decision=decision,
            action_code=action_code,
            reason=reason,
            recommended_water_volume_mm=rec_water_mm,
            recommended_duration_minutes=rec_duration_mins,
            et0_evapotranspiration_mm_day=et0,
            crop_evapotranspiration_etc_mm_day=etc,
            crop_coefficient_kc=kc,
            soil_water_depletion_percent=depletion_pct,
            water_saving_tips=tips,
            next_check_hours=next_check
        )

irrigation_service = IrrigationService()
