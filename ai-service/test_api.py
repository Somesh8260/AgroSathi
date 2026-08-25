import sys
import os

AI_SERVICE_DIR = os.path.abspath(os.path.dirname(__file__))
ROOT_DIR = os.path.abspath(os.path.join(AI_SERVICE_DIR, ".."))
for p in [AI_SERVICE_DIR, ROOT_DIR]:
    if p not in sys.path:
        sys.path.insert(0, p)

# pyrefly: ignore [missing-import]
from fastapi.testclient import TestClient
# pyrefly: ignore [missing-import]
from app.main import app

client = TestClient(app)

def test_root():
    res = client.get("/")
    assert res.status_code == 200
    print("[PASS] Root & health endpoint verified:", res.json()["status"])

def test_crop_prediction():
    payload = {
        "nitrogen": 90.0,
        "phosphorus": 42.0,
        "potassium": 43.0,
        "temperature": 25.5,
        "humidity": 80.0,
        "ph": 6.5,
        "rainfall": 210.0,
        "state": "Odisha",
        "season": "Kharif"
    }
    res = client.post("/predict/crop", json=payload)
    assert res.status_code == 200
    data = res.json()
    print(f"[PASS] Crop Prediction: Recommended={data['recommended_crop']}, Confidence={data['confidence']}%, Alternatives={[a['crop'] for a in data['top_alternatives']]}")
    assert data["recommended_crop"].lower() == "rice"

def test_yield_prediction():
    payload = {
        "crop": "Rice",
        "state": "Odisha",
        "season": "Kharif",
        "soil_type": "Alluvial",
        "area_ha": 2.5,
        "annual_rainfall_mm": 1350.0,
        "mean_temperature_c": 28.0,
        "fertilizer_n_kg_ha": 95.0,
        "fertilizer_p_kg_ha": 45.0,
        "fertilizer_k_kg_ha": 40.0,
        "irrigation_percent": 80.0
    }
    res = client.post("/predict/yield", json=payload)
    assert res.status_code == 200
    data = res.json()
    print(f"[PASS] Yield Prediction: {data['predicted_yield_tons_per_ha']} tons/ha, Total={data['total_estimated_production_tons']} tons")

def test_disease_prediction():
    payload = {
        "crop_hint": "Tomato Early Blight",
        "state": "Odisha"
    }
    res = client.post("/predict/disease", json=payload)
    assert res.status_code == 200
    data = res.json()
    print(f"[PASS] Disease Diagnostic: {data['crop_name']} -> {data['disease_name']} ({data['confidence_score']}%)")

def test_soil_analysis():
    payload = {
        "nitrogen_kg_ha": 210.0,
        "phosphorus_kg_ha": 14.0,
        "potassium_kg_ha": 195.0,
        "organic_carbon_percent": 0.48,
        "ph": 6.2,
        "electrical_conductivity_ds_m": 0.85,
        "moisture_percent": 38.0,
        "soil_type": "Coastal Alluvial"
    }
    res = client.post("/predict/soil", json=payload)
    assert res.status_code == 200
    data = res.json()
    print(f"[PASS] Soil Health: Score={data['soil_health_score']}/100 ({data['health_status']}), Deficiencies={data['deficiencies']}")

def test_irrigation():
    payload = {
        "soil_moisture_percent": 24.0,
        "crop": "Rice",
        "crop_stage": "Vegetative",
        "soil_type": "Clay Loam",
        "temperature_c": 32.0,
        "humidity_percent": 65.0,
        "rainfall_forecast_24h_mm": 0.0,
        "rainfall_forecast_48h_mm": 5.0
    }
    res = client.post("/predict/irrigation", json=payload)
    assert res.status_code == 200
    data = res.json()
    print(f"[PASS] Irrigation: Decision={data['decision']}, Water={data['recommended_water_volume_mm']} mm, ETc={data['crop_evapotranspiration_etc_mm_day']} mm/day")

def test_stress():
    payload = {
        "ndvi": 0.72,
        "ndwi": 0.28,
        "surface_temperature_c": 29.5,
        "soil_moisture_percent": 36.0,
        "crop": "Rice"
    }
    res = client.post("/predict/stress", json=payload)
    assert res.status_code == 200
    data = res.json()
    print(f"[PASS] Satellite Stress: Status={data['stress_status']}, Vigor={data['vegetation_vigor']}")

if __name__ == "__main__":
    print("=== Running AgroSathi AI Microservice Tests ===")
    test_root()
    test_crop_prediction()
    test_yield_prediction()
    test_disease_prediction()
    test_soil_analysis()
    test_irrigation()
    test_stress()
    print("=== All 7 AI/ML Microservice tests passed successfully! ===")
