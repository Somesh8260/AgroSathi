import re
from app.schemas.advisory import AdvisoryRequest, AdvisoryResponse, AdvisoryActionItem

AGRONOMIC_KNOWLEDGE_SNIPPETS = {
    "fertilizer": "For nitrogen management, avoid full basal broadcast of urea. Split into 3 stages: 50% basal + 25% active tillering + 25% panicle initiation. Mix with neem cake powder (20% w/w) to slow nitrification.",
    "pest": "For stem borer or leaf folder in paddy, install 5 pheromone traps per acre. If ETL exceeds 1 egg mass per sq. meter, spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or release Trichogramma chilonis egg parasitoids @ 50,000/ha.",
    "water": "Practice Alternate Wetting and Drying (AWD) in paddy fields using a perforated field water tube. This saves up to 30% water and reduces methane emissions by 40% without yield penalty.",
    "organic": "Prepare Dashaparni Kashayam using leaves of 10 local bitter/medicinal plants (Neem, Karanj, Calotropis, Custard apple, Datura) fermented in cow urine for broad-spectrum sucking pest control."
}

class AdvisoryService:
    def generate_advisory(self, req: AdvisoryRequest) -> AdvisoryResponse:
        query = req.farmer_query.lower()
        lang = req.language or "en"

        action_items = []
        organic_tips = []

        if "water" in query or "irrigate" in query or "rain" in query:
            action_items.append(AdvisoryActionItem(
                title="Irrigation Timing Strategy",
                action_type="Water Management",
                urgency="Medium",
                description="Adopt Alternate Wetting & Drying (AWD) to conserve water reserves. Do not flood fields beyond 3-5 cm depth."
            ))
            organic_tips.append("Apply crop residue mulch to lower soil temperature and conserve capillary water.")
        elif "pest" in query or "insect" in query or "worm" in query or "bug" in query:
            action_items.append(AdvisoryActionItem(
                title="Integrated Pest Management (IPM)",
                action_type="Biosecurity",
                urgency="High",
                description="Install yellow sticky traps (10/acre) and release Trichogramma bio-agents before chemical spraying."
            ))
            organic_tips.append("Spray Neem Seed Kernel Extract (5% NSKE) or Agniastra @ 30ml/10L water during evening hours.")
        elif "fertilizer" in query or "urea" in query or "dap" in query or "nutrient" in query:
            action_items.append(AdvisoryActionItem(
                title="Balanced N-P-K Split Schedule",
                action_type="Nutrient Management",
                urgency="Medium",
                description="Apply Urea in 3 equal splits blended with neem oil/cake to reduce volatilization and leaching."
            ))
            organic_tips.append("Incorporate 200L/acre Jeevamrutha every 15 days to activate native microbial mycorrhizae.")
        else:
            action_items.append(AdvisoryActionItem(
                title=f"Crop Care Plan for {req.crop or 'Paddy'}",
                action_type="General Agronomy",
                urgency="Normal",
                description=f"Monitor soil moisture, check leaf collar nodes for spot blights, and ensure field drainage channels are unobstructed in {req.district or 'your district'}."
            ))
            organic_tips.append("Apply 2% Panchagavya foliar spray to boost systemic plant vigor.")

        summary = (
            f"Advisory for {req.farmer_query}: For your {req.crop or 'crop'} in {req.district or 'your district'}, {req.state or 'Odisha'}, "
            f"maintain balanced soil management, inspect for early disease lesions, and optimize water application according to current weather."
        )

        return AdvisoryResponse(
            success=True,
            summary=summary,
            key_recommendations=action_items,
            organic_regenerative_tips=organic_tips,
            market_and_scheme_advisory="Check your nearest KVK or PM-KISAN / KALIA portal for verified bio-fertilizer and certified seed subsidies.",
            audio_transcript_clean=req.farmer_query,
            detected_language=lang
        )

advisory_service = AdvisoryService()
