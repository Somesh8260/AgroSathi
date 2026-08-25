from app.schemas.stress import CropStressRequest, CropStressResponse

class StressService:
    def analyze(self, req: CropStressRequest) -> CropStressResponse:
        ndvi_val = req.ndvi
        ndwi_val = req.ndwi if req.ndwi is not None else 0.2
        temp_val = req.surface_temperature_c or 30.0
        moisture_val = req.soil_moisture_percent or 30.0

        factors = []
        stress_score = 0.0

        if ndvi_val < 0.35:
            factors.append("Low Chlorophyll / Severe Canopy Defoliation (NDVI < 0.35)")
            stress_score += 45
            vigor = "Poor / Severely Stressed"
        elif ndvi_val < 0.55:
            factors.append("Sub-optimal Vegetative Canopy Cover (NDVI 0.35 - 0.55)")
            stress_score += 25
            vigor = "Moderate Vigor"
        else:
            vigor = "High Vegetative Vigor"

        if ndwi_val < 0.10:
            factors.append("Canopy Water Deficit / Dehydration (NDWI < 0.10)")
            stress_score += 30
            canopy_water = "Severely Deficient"
        elif ndwi_val < 0.25:
            factors.append("Mild Canopy Moisture Strain")
            stress_score += 15
            canopy_water = "Moderate Hydration"
        else:
            canopy_water = "Well Hydrated"

        if temp_val > 36.0:
            factors.append(f"Elevated Canopy Surface Thermal Heat ({temp_val}°C)")
            stress_score += 20

        if moisture_val < 20.0:
            factors.append(f"Depleted Root-Zone Moisture ({moisture_val}%)")
            stress_score += 20

        stress_score = min(100.0, stress_score)

        if stress_score >= 60.0:
            status = "Severe Stress Detected"
            actions = [
                "Deploy on-ground agricultural scout to inspect plot coordinates for root rot or sudden pest flare-up.",
                "Execute emergency pulse irrigation if root-zone moisture is below 20%.",
                "Apply anti-transpirant / 2% Kaolin spray or light foliar micronutrient spray in the evening."
            ]
        elif stress_score >= 30.0:
            status = "Moderate Stress"
            actions = [
                "Schedule light irrigation within the next 24-36 hours.",
                "Monitor for early nymph infestation along canopy borders.",
                "Apply Jeevamrutha or 1% 19-19-19 foliar spray to stimulate vegetative recovery."
            ]
        else:
            status = "Optimal / Healthy Crop"
            actions = [
                "Vegetation is flourishing within regional agro-climatic norms.",
                "Maintain scheduled nutrient top-dressing and routine scouting."
            ]

        if not factors:
            factors.append("No significant abiotic or biotic stress indicators detected.")

        summary = (
            f"Sentinel-2 Spectral telemetry reveals NDVI of {ndvi_val:.2f} and NDWI of {ndwi_val:.2f}. "
            f"Overall crop status: {status} with stress index {stress_score:.1f}%."
        )

        return CropStressResponse(
            success=True,
            stress_status=status,
            stress_score_percent=round(stress_score, 1),
            vegetation_vigor=vigor,
            canopy_water_status=canopy_water,
            primary_stress_factors=factors,
            satellite_bands_interpreted={
                "B4_Red": "665 nm (Chlorophyll absorption)",
                "B8_NIR": "842 nm (Cell structure reflectance)",
                "B11_SWIR": "1610 nm (Canopy moisture sensitivity)",
                "calculated_NDVI": round(ndvi_val, 3),
                "calculated_NDWI": round(ndwi_val, 3)
            },
            recommended_field_actions=actions,
            telemetry_summary=summary
        )

stress_service = StressService()
