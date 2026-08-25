from app.schemas.soil import SoilHealthRequest, SoilHealthResponse, NutrientAssessment

class SoilService:
    def analyze(self, req: SoilHealthRequest) -> SoilHealthResponse:
        # 1. Evaluate Nitrogen (ICAR Norms: Low < 280, Med 280-560, High > 560 kg/ha)
        if req.nitrogen_kg_ha < 280:
            n_status = "Low"
            n_adj = 1.25
            n_advice = f"Deficit by {280 - req.nitrogen_kg_ha:.0f} kg/ha. Apply 25% additional Nitrogen split in 3 doses + incorporate green manure (Dhaincha)."
        elif req.nitrogen_kg_ha <= 560:
            n_status = "Medium (Optimal)"
            n_adj = 1.0
            n_advice = "Optimal reserve. Apply standard recommended nitrogen dose for the selected crop."
        else:
            n_status = "High"
            n_adj = 0.75
            n_advice = "Excessive Nitrogen. Cut chemical top-dressing by 25% to avoid crop lodging and fungal flare-ups."

        # 2. Evaluate Phosphorus (ICAR Norms: Low < 23, Med 23-56, High > 56 kg/ha P2O5)
        if req.phosphorus_kg_ha < 23:
            p_status = "Low"
            p_adj = 1.25
            p_advice = f"Phosphorus deficient ({req.phosphorus_kg_ha} kg/ha). Apply Single Super Phosphate (SSP) @ 100 kg/ha + PSB bio-fertilizer."
        elif req.phosphorus_kg_ha <= 56:
            p_status = "Medium (Optimal)"
            p_adj = 1.0
            p_advice = "Adequate basal phosphorus available for robust root elongation."
        else:
            p_status = "High"
            p_adj = 0.75
            p_advice = "High Phosphorus. Avoid excessive DAP to prevent micronutrient (Zinc/Iron) lock."

        # 3. Evaluate Potassium (ICAR Norms: Low < 140, Med 140-280, High > 280 kg/ha K2O)
        if req.potassium_kg_ha < 140:
            k_status = "Low"
            k_adj = 1.25
            k_advice = f"Potassium deficient ({req.potassium_kg_ha} kg/ha). Apply Muriate of Potash (MOP) @ 40 kg/ha or wood ash for disease resistance."
        elif req.potassium_kg_ha <= 280:
            k_status = "Medium (Optimal)"
            k_adj = 1.0
            k_advice = "Healthy Potassium level. Provides excellent drought and lodging tolerance."
        else:
            k_status = "High"
            k_adj = 0.75
            k_advice = "Abundant Potassium reserves present in soil profile."

        # 4. Evaluate Organic Carbon (ICAR: Low < 0.50%, Med 0.50-0.75%, High > 0.75%)
        if req.organic_carbon_percent < 0.50:
            oc_status = "Low"
            oc_points = int(req.organic_carbon_percent / 0.50 * 15)
        elif req.organic_carbon_percent <= 0.75:
            oc_status = "Medium"
            oc_points = 20
        else:
            oc_status = "High"
            oc_points = 25

        # 5. Evaluate pH
        if req.ph < 5.5:
            ph_class = "Strongly Acidic"
            ph_remedy = "Apply Agricultural Lime (CaCO3) @ 2.5 t/ha or dolomite during summer ploughing."
            ph_score = 12
        elif req.ph < 6.5:
            ph_class = "Slightly Acidic"
            ph_remedy = "Apply basic slag / paper mill sludge @ 1.0 t/ha and increase organic compost."
            ph_score = 20
        elif req.ph <= 7.5:
            ph_class = "Neutral (Optimal 6.5 - 7.5)"
            ph_remedy = "Ideal nutrient availability zone. All primary and secondary nutrients are maximally bioavailable."
            ph_score = 25
        elif req.ph <= 8.5:
            ph_class = "Moderately Alkaline"
            ph_remedy = "Apply Gypsum (CaSO4) @ 1.5 t/ha and use ammonium sulfate or SSP."
            ph_score = 18
        else:
            ph_class = "Strongly Alkaline / Sodic"
            ph_remedy = "Apply Gypsum @ 3.0 t/ha, ensure field drainage channels, and green manure with Dhaincha."
            ph_score = 10

        n_pts = 20 if n_status == "Medium (Optimal)" else (14 if n_status == "High" else 10)
        p_pts = 15 if p_status == "Medium (Optimal)" else (12 if p_status == "High" else 8)
        k_pts = 15 if k_status == "Medium (Optimal)" else (12 if k_status == "High" else 8)
        total_score = min(100, max(20, n_pts + p_pts + k_pts + oc_points + ph_score))

        if total_score >= 80:
            health_status = "Excellent (Highly Fertile)"
        elif total_score >= 65:
            health_status = "Good (Balanced Productivity)"
        elif total_score >= 50:
            health_status = "Moderate (Requires Organic Amendments)"
        else:
            health_status = "Degraded (Urgent Soil Reclamation Needed)"

        deficiencies = []
        if n_status == "Low": deficiencies.append("Available Nitrogen Deficit")
        if p_status == "Low": deficiencies.append("Available Phosphorus Deficit")
        if k_status == "Low": deficiencies.append("Available Potassium Deficit")
        if oc_status == "Low": deficiencies.append("Low Soil Organic Carbon (<0.50%)")
        if req.ph < 6.0: deficiencies.append("Soil Acidity")

        excesses = []
        if n_status == "High": excesses.append("High Residual Nitrogen")
        if p_status == "High": excesses.append("Excessive Phosphorus Accumulation")
        if req.ph > 8.0: excesses.append("Alkalinity / Salinity Hazard")

        macro_nutrients = {
            "nitrogen": NutrientAssessment(
                status=n_status,
                measured=req.nitrogen_kg_ha,
                unit="kg/ha",
                optimal_range="280 - 560 kg/ha",
                adjustment_factor=n_adj,
                advice=n_advice
            ),
            "phosphorus": NutrientAssessment(
                status=p_status,
                measured=req.phosphorus_kg_ha,
                unit="kg/ha (P2O5)",
                optimal_range="23 - 56 kg/ha",
                adjustment_factor=p_adj,
                advice=p_advice
            ),
            "potassium": NutrientAssessment(
                status=k_status,
                measured=req.potassium_kg_ha,
                unit="kg/ha (K2O)",
                optimal_range="140 - 280 kg/ha",
                adjustment_factor=k_adj,
                advice=k_advice
            )
        }

        fertilizer_plan = {
            "urea_split_recommendation": "1/3 Basal + 1/3 Active Tillering + 1/3 Panicle Initiation",
            "dap_or_ssp_strategy": "Basal placement 5 cm below seed depth",
            "mop_timing": "50% Basal + 50% at flowering",
            "bio_fertilizer_inoculants": ["Azotobacter / Azospirillum @ 2 kg/ha", "PSB (Phosphate Solubilizing Bacteria) @ 2 kg/ha", "KMB (Potash Mobilizing Biofertilizer) @ 1 kg/ha"]
        }

        organic_recipe = [
            "Jeevamrutha Application: Mix 10kg cow dung + 10L cow urine + 2kg jaggery + 2kg pulse flour + handful virgin bund soil in 200L water. Ferment for 48 hrs. Apply 200L/acre via irrigation.",
            "Ghana Jeevamrutha: 100kg sun-dried desi cow dung composted with 5L cow urine. Broadcast 100kg/acre during last ploughing.",
            "Green Manuring: Sow Dhaincha (Sesbania aculeata) @ 20 kg/ha and incorporate at 45 days (before flowering) to add 20-25 kg N/ha and 15 t/ha fresh biomass."
        ]

        return SoilHealthResponse(
            success=True,
            soil_health_score=total_score,
            health_status=health_status,
            soil_texture=req.soil_type or "Alluvial Clay Loam",
            ph_classification=ph_class,
            ph_remedy=ph_remedy,
            macro_nutrients=macro_nutrients,
            deficiencies=deficiencies,
            excesses=excesses,
            fertilizer_plan=fertilizer_plan,
            organic_soil_building_recipe=organic_recipe,
            icar_benchmark_standard="ICAR Soil Health Card Framework (IISS Bhopal Guidelines)"
        )

soil_service = SoilService()
