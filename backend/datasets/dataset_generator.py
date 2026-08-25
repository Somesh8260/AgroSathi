import csv
import json
import random
import os
import math

random.seed(42)

# 22 Crops with realistic agronomic optimal ranges (Mean, Std Dev)
# N (kg/ha), P (kg/ha), K (kg/ha), Temp (°C), Humidity (%), pH, Rainfall (mm)
CROP_PROFILES = {
    "rice": {
        "N": (80, 15), "P": (47, 10), "K": (40, 10),
        "temperature": (23.5, 3.0), "humidity": (82.0, 5.0),
        "ph": (6.5, 0.6), "rainfall": (235.0, 30.0)
    },
    "maize": {
        "N": (77, 12), "P": (48, 10), "K": (20, 5),
        "temperature": (22.5, 3.5), "humidity": (65.0, 7.0),
        "ph": (6.5, 0.5), "rainfall": (85.0, 15.0)
    },
    "chickpea": {
        "N": (40, 8), "P": (68, 8), "K": (80, 8),
        "temperature": (18.8, 2.0), "humidity": (17.0, 3.0),
        "ph": (7.3, 0.4), "rainfall": (80.0, 10.0)
    },
    "kidneybeans": {
        "N": (20, 6), "P": (67, 8), "K": (20, 5),
        "temperature": (20.0, 2.5), "humidity": (21.5, 3.5),
        "ph": (5.7, 0.4), "rainfall": (105.0, 15.0)
    },
    "pigeonpeas": {
        "N": (20, 6), "P": (67, 8), "K": (20, 5),
        "temperature": (27.5, 3.5), "humidity": (48.0, 8.0),
        "ph": (5.8, 0.6), "rainfall": (150.0, 25.0)
    },
    "mothbeans": {
        "N": (21, 6), "P": (48, 8), "K": (20, 5),
        "temperature": (28.0, 3.0), "humidity": (53.0, 7.0),
        "ph": (6.8, 0.6), "rainfall": (51.0, 10.0)
    },
    "mungbean": {
        "N": (21, 6), "P": (47, 8), "K": (20, 5),
        "temperature": (28.5, 2.5), "humidity": (85.0, 4.0),
        "ph": (6.7, 0.5), "rainfall": (48.0, 8.0)
    },
    "blackgram": {
        "N": (40, 8), "P": (67, 8), "K": (19, 4),
        "temperature": (30.0, 3.0), "humidity": (65.0, 6.0),
        "ph": (7.1, 0.4), "rainfall": (68.0, 10.0)
    },
    "lentil": {
        "N": (18, 5), "P": (68, 8), "K": (19, 4),
        "temperature": (24.5, 3.5), "humidity": (64.5, 6.0),
        "ph": (6.9, 0.5), "rainfall": (45.0, 8.0)
    },
    "pomegranate": {
        "N": (18, 5), "P": (19, 4), "K": (40, 5),
        "temperature": (21.8, 3.0), "humidity": (90.0, 4.0),
        "ph": (6.4, 0.5), "rainfall": (107.0, 10.0)
    },
    "banana": {
        "N": (100, 12), "P": (82, 8), "K": (50, 6),
        "temperature": (27.3, 2.0), "humidity": (80.0, 4.0),
        "ph": (6.0, 0.4), "rainfall": (104.0, 15.0)
    },
    "mango": {
        "N": (20, 5), "P": (27, 5), "K": (30, 5),
        "temperature": (31.2, 3.0), "humidity": (50.0, 6.0),
        "ph": (5.8, 0.5), "rainfall": (95.0, 12.0)
    },
    "grapes": {
        "N": (23, 6), "P": (132, 12), "K": (200, 10),
        "temperature": (23.8, 4.0), "humidity": (82.0, 3.0),
        "ph": (6.0, 0.5), "rainfall": (69.0, 8.0)
    },
    "watermelon": {
        "N": (99, 10), "P": (17, 4), "K": (50, 6),
        "temperature": (25.5, 2.5), "humidity": (85.0, 4.0),
        "ph": (6.5, 0.4), "rainfall": (50.0, 7.0)
    },
    "muskmelon": {
        "N": (100, 10), "P": (17, 4), "K": (50, 6),
        "temperature": (28.6, 2.0), "humidity": (92.0, 3.0),
        "ph": (6.4, 0.4), "rainfall": (24.0, 5.0)
    },
    "apple": {
        "N": (20, 5), "P": (134, 10), "K": (199, 8),
        "temperature": (22.6, 2.5), "humidity": (92.0, 3.0),
        "ph": (5.9, 0.4), "rainfall": (112.0, 12.0)
    },
    "orange": {
        "N": (20, 5), "P": (16, 4), "K": (10, 3),
        "temperature": (22.7, 3.5), "humidity": (92.0, 3.0),
        "ph": (7.0, 0.5), "rainfall": (110.0, 10.0)
    },
    "papaya": {
        "N": (50, 8), "P": (59, 8), "K": (50, 6),
        "temperature": (33.7, 3.5), "humidity": (92.0, 3.0),
        "ph": (6.7, 0.4), "rainfall": (142.0, 15.0)
    },
    "coconut": {
        "N": (22, 5), "P": (17, 4), "K": (30, 5),
        "temperature": (27.4, 2.0), "humidity": (95.0, 3.0),
        "ph": (6.0, 0.4), "rainfall": (175.0, 20.0)
    },
    "cotton": {
        "N": (118, 12), "P": (46, 8), "K": (19, 4),
        "temperature": (24.0, 3.0), "humidity": (80.0, 5.0),
        "ph": (6.9, 0.5), "rainfall": (80.0, 12.0)
    },
    "jute": {
        "N": (78, 10), "P": (46, 8), "K": (40, 6),
        "temperature": (25.0, 2.5), "humidity": (79.0, 5.0),
        "ph": (6.7, 0.5), "rainfall": (175.0, 20.0)
    },
    "coffee": {
        "N": (101, 12), "P": (28, 5), "K": (30, 5),
        "temperature": (25.5, 2.5), "humidity": (58.0, 7.0),
        "ph": (6.8, 0.4), "rainfall": (158.0, 20.0)
    }
}

def generate_crop_dataset(output_path: str, samples_per_crop: int = 100):
    rows = []
    for crop, ranges in CROP_PROFILES.items():
        for _ in range(samples_per_crop):
            n = max(0, int(random.gauss(ranges["N"][0], ranges["N"][1])))
            p = max(0, int(random.gauss(ranges["P"][0], ranges["P"][1])))
            k = max(0, int(random.gauss(ranges["K"][0], ranges["K"][1])))
            temp = round(random.gauss(ranges["temperature"][0], ranges["temperature"][1]), 2)
            hum = round(min(100, max(10, random.gauss(ranges["humidity"][0], ranges["humidity"][1]))), 2)
            ph = round(min(9.5, max(4.0, random.gauss(ranges["ph"][0], ranges["ph"][1]))), 2)
            rain = round(max(10, random.gauss(ranges["rainfall"][0], ranges["rainfall"][1])), 2)
            rows.append([n, p, k, temp, hum, ph, rain, crop])

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["N", "P", "K", "temperature", "humidity", "ph", "rainfall", "label"])
        writer.writerows(rows)
    print(f"Generated {len(rows)} samples in {output_path}")

def generate_yield_dataset(output_path: str, total_samples: int = 3500):
    crops = ["Rice", "Maize", "Cotton", "Sugarcane", "Wheat", "Groundnut", "Chickpea", "Black Gram", "Mustard", "Potato", "Tomato"]
    states = ["Odisha", "Punjab", "Maharashtra", "Andhra Pradesh", "Madhya Pradesh", "Karnataka", "West Bengal", "Gujarat", "Tamil Nadu", "Uttar Pradesh"]
    seasons = ["Kharif", "Rabi", "Zaid", "Whole Year"]
    soils = ["Alluvial", "Black Soil", "Red & Laterite", "Clay Loam", "Sandy Loam"]

    base_yields = {
        "Rice": 3.8, "Maize": 4.2, "Cotton": 2.1, "Sugarcane": 72.0, "Wheat": 4.5,
        "Groundnut": 2.4, "Chickpea": 1.5, "Black Gram": 1.2, "Mustard": 1.8, "Potato": 22.5, "Tomato": 26.0
    }

    rows = []
    for _ in range(total_samples):
        crop = random.choice(crops)
        state = random.choice(states)
        season = random.choice(seasons)
        soil = random.choice(soils)
        area = round(random.uniform(0.5, 25.0), 2)
        rainfall = round(random.uniform(400, 2200), 1)
        temp = round(random.uniform(18, 38), 1)
        fert_n = round(random.uniform(20, 180), 1)
        fert_p = round(random.uniform(10, 90), 1)
        fert_k = round(random.uniform(10, 90), 1)
        irrigation_pct = round(random.uniform(20, 100), 1)

        # Agronomic yield function with sensible elasticities
        base = base_yields[crop]
        # Soil factor
        soil_mult = 1.1 if soil in ["Alluvial", "Black Soil"] else 0.92
        # State factor
        state_mult = 1.15 if state in ["Punjab", "Andhra Pradesh"] else 0.98
        # Fertilizer response (diminishing returns)
        fert_eff = (fert_n * 0.4 + fert_p * 0.3 + fert_k * 0.3) / 100.0
        fert_mult = 0.75 + 0.35 * (1 - math.exp(-fert_eff))
        # Irrigation & weather
        water_mult = 0.8 + 0.25 * (irrigation_pct / 100.0) + 0.1 * min(1.0, rainfall / 1200.0)
        # Noise
        noise = random.uniform(0.9, 1.1)

        yield_val = round(base * soil_mult * state_mult * fert_mult * water_mult * noise, 2)
        rows.append([crop, state, season, soil, area, rainfall, temp, fert_n, fert_p, fert_k, irrigation_pct, yield_val])

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["crop", "state", "season", "soil_type", "area_ha", "annual_rainfall_mm", "mean_temperature_c", "fertilizer_n_kg_ha", "fertilizer_p_kg_ha", "fertilizer_k_kg_ha", "irrigation_percent", "yield_tons_per_ha"])
        writer.writerows(rows)
    print(f"Generated {len(rows)} yield records in {output_path}")

def generate_soil_norms(output_path: str):
    soil_norms = {
        "reference": "ICAR - Indian Institute of Soil Science & National Soil Health Card Scheme",
        "parameters": {
            "nitrogen_kg_per_ha": {
                "unit": "kg/ha",
                "low": {"max": 280, "rating": "Low", "adjustment_factor": 1.25, "advice": "Apply 25% extra Nitrogen via FYM / split Urea"},
                "medium": {"min": 280, "max": 560, "rating": "Medium", "adjustment_factor": 1.0, "advice": "Apply standard recommended dose of Nitrogen"},
                "high": {"min": 560, "rating": "High", "adjustment_factor": 0.75, "advice": "Reduce chemical Nitrogen by 25% to prevent lodging & pest surge"}
            },
            "phosphorus_kg_per_ha": {
                "unit": "kg/ha (P2O5)",
                "low": {"max": 23, "rating": "Low", "adjustment_factor": 1.25, "advice": "Incorporate Single Super Phosphate (SSP) or Rock Phosphate with PSB"},
                "medium": {"min": 23, "max": 56, "rating": "Medium", "adjustment_factor": 1.0, "advice": "Maintain standard basal Phosphorus"},
                "high": {"min": 56, "rating": "High", "adjustment_factor": 0.75, "advice": "Reduce Phosphorus application to avoid zinc-phosphorus lock"}
            },
            "potassium_kg_per_ha": {
                "unit": "kg/ha (K2O)",
                "low": {"max": 140, "rating": "Low", "adjustment_factor": 1.25, "advice": "Apply Muriate of Potash (MOP) or bio-potash / wood ash"},
                "medium": {"min": 140, "max": 280, "rating": "Medium", "adjustment_factor": 1.0, "advice": "Optimal Potassium reserve"},
                "high": {"min": 280, "rating": "High", "adjustment_factor": 0.75, "advice": "Adequate Potassium present"}
            },
            "organic_carbon_percent": {
                "unit": "%",
                "very_low": {"max": 0.40, "rating": "Very Low", "advice": "Apply 10 tons/ha FYM or incorporate Dhaincha (Sesbania) green manure"},
                "low": {"min": 0.40, "max": 0.50, "rating": "Low", "advice": "Apply Vermicompost @ 2.5 t/ha and practice crop residue mulching"},
                "medium": {"min": 0.50, "max": 0.75, "rating": "Medium", "advice": "Moderate organic matter; maintain regular compost additions"},
                "high": {"min": 0.75, "rating": "High / Fertile", "advice": "Excellent soil biological active carbon pool"}
            },
            "ph": {
                "strongly_acidic": {"max": 5.5, "rating": "Strongly Acidic", "remedy": "Apply Agricultural Lime (CaCO3) @ 2.0 - 3.5 t/ha depending on texture"},
                "moderately_acidic": {"min": 5.5, "max": 6.5, "rating": "Slightly/Moderately Acidic", "remedy": "Apply basic slag or paper mill sludge @ 1.0 t/ha"},
                "neutral": {"min": 6.5, "max": 7.5, "rating": "Neutral (Optimal)", "remedy": "Ideal nutrient availability zone"},
                "alkaline": {"min": 7.5, "max": 8.5, "rating": "Moderately Alkaline", "remedy": "Apply Gypsum (CaSO4) @ 2 t/ha and sulfur-containing fertilizers"},
                "strongly_alkaline": {"min": 8.5, "rating": "Strongly Alkaline / Sodic", "remedy": "Reclaim with Gypsum + deep drainage + green manuring (Dhaincha)"}
            },
            "electrical_conductivity_ds_m": {
                "unit": "dS/m",
                "normal": {"max": 1.0, "status": "Non-saline (Optimal)"},
                "critical": {"min": 1.0, "max": 2.0, "status": "Critical for sensitive crops"},
                "saline": {"min": 2.0, "status": "Saline Soil (Requires leaching & salt-tolerant varieties)"}
            }
        }
    }
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(soil_norms, f, indent=2)
    print(f"Saved ICAR Soil Norms in {output_path}")

if __name__ == "__main__":
    generate_crop_dataset("ai-service/datasets/crop_recommendation.csv", 100)
    generate_yield_dataset("ai-service/datasets/crop_yield_india.csv", 3500)
    generate_soil_norms("ai-service/datasets/soil_health_norms.json")
