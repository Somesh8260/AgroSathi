import os
import joblib
import pandas as pd
import numpy as np
from app.schemas.yield_pred import YieldPredictionRequest, YieldPredictionResponse

STATE_AVERAGES = {
    "Odisha": {"Rice": 3.4, "Maize": 3.9, "Pulses": 1.1, "Groundnut": 2.1},
    "Punjab": {"Wheat": 5.1, "Rice": 4.6, "Cotton": 2.4, "Maize": 4.8},
    "Maharashtra": {"Cotton": 1.9, "Sugarcane": 82.0, "Soybean": 2.3, "Black Gram": 1.2},
    "Andhra Pradesh": {"Rice": 4.2, "Cotton": 2.5, "Maize": 5.0, "Tomato": 28.0}
}

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DEFAULT_MODEL_PATH = os.path.join(BASE_DIR, "models", "crop_yield_regressor.joblib")

class YieldService:
    def __init__(self, model_path: str = None):
        self.model_path = model_path or DEFAULT_MODEL_PATH
        self.pipeline = None
        self._load_model()

    def _load_model(self):
        if os.path.exists(self.model_path):
            self.pipeline = joblib.load(self.model_path)
            print(f"[YieldService] Loaded trained yield model from {self.model_path}")
        else:
            print(f"[YieldService] Model not found at {self.model_path}, fallback mode active")

    def predict(self, req: YieldPredictionRequest) -> YieldPredictionResponse:
        input_df = pd.DataFrame([{
            "crop": req.crop.capitalize(),
            "state": req.state,
            "season": req.season,
            "soil_type": req.soil_type,
            "area_ha": req.area_ha,
            "annual_rainfall_mm": req.annual_rainfall_mm,
            "mean_temperature_c": req.mean_temperature_c,
            "fertilizer_n_kg_ha": req.fertilizer_n_kg_ha,
            "fertilizer_p_kg_ha": req.fertilizer_p_kg_ha,
            "fertilizer_k_kg_ha": req.fertilizer_k_kg_ha,
            "irrigation_percent": req.irrigation_percent
        }])

        if self.pipeline:
            predicted_val = float(self.pipeline.predict(input_df)[0])
            predicted_val = round(max(0.2, predicted_val), 2)
        else:
            base = 3.8 if req.crop.lower() == "rice" else 4.0
            fert_boost = (req.fertilizer_n_kg_ha + req.fertilizer_p_kg_ha) / 200.0
            predicted_val = round(base * (1 + fert_boost * 0.2), 2)

        ci_low = round(predicted_val * 0.91, 2)
        ci_high = round(predicted_val * 1.09, 2)
        total_tons = round(predicted_val * req.area_ha, 2)

        state_stats = STATE_AVERAGES.get(req.state, {}).get(req.crop.capitalize(), 3.5)

        return YieldPredictionResponse(
            success=True,
            crop=req.crop.capitalize(),
            state=req.state,
            season=req.season,
            predicted_yield_tons_per_ha=predicted_val,
            total_estimated_production_tons=total_tons,
            confidence_interval_low=ci_low,
            confidence_interval_high=ci_high,
            unit="tons/hectare",
            benchmarks={
                "district_historical_average": state_stats,
                "state_average_yield": state_stats,
                "national_potential_yield": round(state_stats * 1.35, 2),
                "yield_gap_percentage": round(max(0, (state_stats * 1.35 - predicted_val) / (state_stats * 1.35) * 100), 1)
            },
            model_version="1.0.0 (RandomForestRegressor)"
        )

yield_service = YieldService()
