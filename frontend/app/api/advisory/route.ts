import { NextRequest, NextResponse } from "next/server";
import { generateGeminiContent } from "@/lib/gemini";
import { Type } from "@google/genai";

function generateFallbackAdvisories(params: any) {
  const { farmerName, location, primaryCrop, soilData, satelliteData, weatherData } = params;
  const district = location?.district || "Cuttack";
  const state = location?.state || "Odisha";
  const crop = primaryCrop || "Paddy";
  const nitrogen = soilData?.nitrogenKgPerHa || 220;
  const ndvi = satelliteData?.ndvi || 0.72;
  const rainNextDays = weatherData?.forecast?.[0]?.rainProbPercent || 40;

  return {
    summaryOverview: `${crop} field in ${district}, ${state} shows stable vegetative canopy (NDVI ${ndvi}) with localized nitrogen requirements and moderate upcoming precipitation probability (${rainNextDays}%).`,
    advisories: [
      {
        id: "adv-irr-1",
        category: "irrigation",
        title: "Regulate Field Water Level & Monitor Precipitation",
        recommendation: rainNextDays > 50
          ? "Suspend scheduled canal irrigation for 36 hours due to incoming rainfall front."
          : "Maintain a shallow 2-3 cm water layer; avoid deep submergence at current tillering stage.",
        urgency: rainNextDays > 50 ? "high" : "medium",
        scientificReason: `Satellite NDWI (${satelliteData?.ndwi || 0.32}) indicates adequate root-zone moisture; preventing excess standing water avoids anaerobic root asphyxiation.`,
        regenerativeTip: "Construct bund trenches to harvest excess runoff into farm ponds for Zaid season recycling.",
        evidence: {
          satelliteSignal: `NDWI Index: ${satelliteData?.ndwi || 0.32} (Optimal moisture level)`,
          soilFactor: `Soil Moisture: ${soilData?.moisturePercent || 35}%`,
          weatherFactor: `Rainfall probability: ${rainNextDays}% in 24h`,
          cropStageFactor: "Tillering stage requires aerobic-anaerobic alternating moisture",
        },
        actions: [
          "Check bund drainage gates to prevent inundation",
          "Postpone heavy irrigation pumping until weather clears",
          "Inspect drainage channels for weed blockages",
        ],
      },
      {
        id: "adv-nut-2",
        category: "fertilizer",
        title: "Top-Dress with Organic Nitrogen & Bio-Stimulant",
        recommendation: nitrogen < 280
          ? "Apply enriched vermicompost (100 kg/acre) with Azospirillum/PSB bio-fertilizers rather than high chemical urea."
          : "Apply balanced N-P-K micronutrient foliar spray in morning hours.",
        urgency: nitrogen < 240 ? "high" : "medium",
        scientificReason: `Soil Health Card registers Available Nitrogen at ${nitrogen} kg/ha (deficient benchmark < 280 kg/ha). Organic split feeding prevents leaching losses.`,
        regenerativeTip: "Broadcast Azolla micro-phylla in paddy water or spray 10% fermented Jeevamrutha to fix atmospheric nitrogen biologically.",
        evidence: {
          satelliteSignal: `Greenness NDVI: ${ndvi}`,
          soilFactor: `Nitrogen: ${nitrogen} kg/ha (Deficient), Organic Carbon: ${soilData?.organicCarbonPercent || 0.48}%`,
          weatherFactor: "Overcast conditions reduce volatilization",
          cropStageFactor: "Peak vegetative tiller formation demands bio-available nitrogen",
        },
        actions: [
          "Incorporate 200L/acre Jeevamrutha with irrigation water",
          "Apply neem-coated urea in splits if using conventional sources",
          "Avoid fertilizer application before heavy cloudbursts",
        ],
      },
      {
        id: "adv-pest-3",
        category: "pest_disease",
        title: "Prophylactic Bio-Protection against Fungal & Sucking Pests",
        recommendation: "Spray cold-pressed Neem Seed Kernel Extract (NSKE 5%) or 10,000 ppm Azadirachtin at 3ml/L water.",
        urgency: "medium",
        scientificReason: `Relative humidity (${weatherData?.current?.humidityPercent || 80}%) combined with warm ambient temperatures (${weatherData?.current?.tempC || 31}°C) creates favorable microclimate for blast spores and planthoppers.`,
        regenerativeTip: "Install 4 bird perches (T-shaped bamboo sticks) per acre to encourage predatory insect-eating birds.",
        evidence: {
          satelliteSignal: `Field Stress Index: ${satelliteData?.fieldStressScore || 18}/100`,
          soilFactor: `pH ${soilData?.ph || 6.5}`,
          weatherFactor: `Humidity: ${weatherData?.current?.humidityPercent || 80}%`,
          cropStageFactor: "Canopy closure increases inner microclimate moisture",
        },
        actions: [
          "Spray Neem oil emulsion during clear evening hours",
          "Set up yellow sticky traps along field perimeter",
          "Scout leaf sheaths and undersides twice weekly",
        ],
      },
      {
        id: "adv-soil-4",
        category: "soil_care",
        title: "Post-Harvest Soil Regeneration & Green Manuring Plan",
        recommendation: "Plan sowing of Sesbania (Dhaincha) or Sunn hemp immediately post-harvest to replenish soil organic carbon.",
        urgency: "low",
        scientificReason: `Soil Organic Carbon (${soilData?.organicCarbonPercent || 0.48}%) is below optimal threshold (0.75%). Leguminous biomass incorporation will add 15-20 tonnes/ha organic biomass.`,
        regenerativeTip: "Incorporate crop stubble with Trichoderma decomposer rather than burning residues.",
        evidence: {
          satelliteSignal: "Historical multi-season biomass variation indicates carbon depletion",
          soilFactor: `Soil OC: ${soilData?.organicCarbonPercent || 0.48}%`,
          weatherFactor: "Post-monsoon soil residual moisture supports rapid green manure germination",
          cropStageFactor: "Planning ahead for crop rotation sequence",
        },
        actions: [
          "Procure certified Sesbania aculeata seeds from KVK/Block office",
          "Apply microbial straw decomposer after combine harvesting",
        ],
      },
    ],
    soilHealthAssessment: {
      overallScore: soilData?.healthScore || 68,
      topDeficiency: nitrogen < 280 ? "Available Nitrogen (N) & Soil Organic Matter" : "Micronutrient Zinc/Boron",
      organicCarbonImprovementPlan: "Integrate 2 tonnes FYM/vermicompost per acre along with in-situ green manuring (Dhaincha) to raise organic carbon towards >0.75%.",
    },
    disclaimer: "AI-generated advisory synthesized from Sentinel-2 satellite indices, Soil Health Card records, and IMD meteorological radar. Consult local Krishi Vigyan Kendra for specialized field intervention.",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      farmerName,
      location,
      primaryCrop,
      season,
      cropStage,
      irrigationType,
      farmingPractice,
      language = "en",
      soilData,
      satelliteData,
      weatherData,
    } = body;

    const prompt = `
You are AgroSathi AI, an expert agricultural scientist and agronomist for Indian farming conditions (working as a Digital Public Good).
Analyze the following multi-source farm telemetry and generate 3 to 4 hyper-specific, actionable, localized, and regenerative agro-advisories for this farmer.

FARMER CONTEXT:
- Farmer: ${farmerName || "Farmer"}
- Location: ${location?.district || "Cuttack"}, ${location?.state || "Odisha"} (Agro-climatic Zone: ${location?.agroClimaticZone || "East Coast Plains"})
- Current Crop: ${primaryCrop || "Paddy"} (Stage: ${cropStage || "Vegetative / Tillering"}, Season: ${season || "Kharif"})
- Irrigation Type: ${irrigationType || "Canal / Rainfed"}
- Farming Practice: ${farmingPractice || "Integrated / Regenerative"}
- Preferred Language: ${language}

SOIL HEALTH METRICS:
- pH: ${soilData?.ph || 6.5}
- Available Nitrogen: ${soilData?.nitrogenKgPerHa || 220} kg/ha (Deficient threshold < 280)
- Phosphorus: ${soilData?.phosphorusKgPerHa || 16} kg/ha
- Potassium: ${soilData?.potassiumKgPerHa || 200} kg/ha
- Organic Carbon: ${soilData?.organicCarbonPercent || 0.48}%
- Soil Moisture: ${soilData?.moisturePercent || 35}%
- Soil Type: ${soilData?.soilType || "Alluvial Loam"}

SATELLITE REMOTE SENSING (Sentinel-2):
- NDVI (Vegetation Health Index): ${satelliteData?.ndvi || 0.72} (-1 to 1)
- NDWI (Water Index): ${satelliteData?.ndwi || 0.32}
- Soil Moisture Surface Index: ${satelliteData?.soilMoistureIndex || 0.60}
- Field Stress Score: ${satelliteData?.fieldStressScore || 18} / 100
- Stress Status: ${satelliteData?.stressStatus || "Healthy"}

WEATHER FORECAST (Next 5-7 days):
- Current: ${weatherData?.current?.tempC || 31}°C, Humidity ${weatherData?.current?.humidityPercent || 80}%, Rain past 24h: ${weatherData?.current?.rainfallPast24hMm || 5}mm
- Upcoming Forecast: ${JSON.stringify(weatherData?.forecast?.slice(0, 4) || [])}

RULES & CONSTRAINTS:
1. Prioritize farmer immediate risk, water efficiency, soil health, and sustainability.
2. Explain the scientific reason and evidence behind every recommendation (Satellite NDVI/NDWI, Soil nutrient deficit, Weather precipitation).
3. Provide low-cost, organic/biological and regenerative farming alternatives (e.g. Jeevamrutha, Neem oil, Azospirillum, green manure, intercropping, straw mulching) alongside safe conventional practices.
4. Keep the language simple, direct, respectful, and actionable for farmers.
5. If the preferred language is Hindi, Odia, Marathi, Telugu, Bengali, Tamil, or Punjabi, formulate the advisory text in that language or clear bilingual format.

Return valid JSON adhering strictly to the response schema.
`;

    try {
      const { text: jsonText } = await generateGeminiContent({
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summaryOverview: {
                type: Type.STRING,
                description: "A concise 2-sentence executive summary of current farm status and primary action.",
              },
              advisories: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    category: {
                      type: Type.STRING,
                      description: "One of: irrigation, fertilizer, pest_disease, weather_risk, soil_care, regenerative",
                    },
                    title: { type: Type.STRING },
                    recommendation: { type: Type.STRING },
                    urgency: {
                      type: Type.STRING,
                      description: "high, medium, or low",
                    },
                    scientificReason: { type: Type.STRING },
                    regenerativeTip: { type: Type.STRING },
                    evidence: {
                      type: Type.OBJECT,
                      properties: {
                        satelliteSignal: { type: Type.STRING },
                        soilFactor: { type: Type.STRING },
                        weatherFactor: { type: Type.STRING },
                        cropStageFactor: { type: Type.STRING },
                      },
                    },
                    actions: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: ["id", "category", "title", "recommendation", "urgency", "scientificReason", "actions"],
                },
              },
              soilHealthAssessment: {
                type: Type.OBJECT,
                properties: {
                  overallScore: { type: Type.NUMBER },
                  topDeficiency: { type: Type.STRING },
                  organicCarbonImprovementPlan: { type: Type.STRING },
                },
              },
              disclaimer: {
                type: Type.STRING,
                description: "Standard agricultural advisory disclaimer.",
              },
            },
            required: ["summaryOverview", "advisories", "disclaimer"],
          },
        },
      });

      const parsed = JSON.parse(jsonText || "{}");
      return NextResponse.json({ success: true, data: parsed });
    } catch (geminiErr: any) {
      console.warn("Gemini advisory call failed, using algorithmic multi-sensor fallback:", geminiErr?.message);
      const fallbackData = generateFallbackAdvisories(body);
      return NextResponse.json({ success: true, data: fallbackData, isFallback: true });
    }
  } catch (error: any) {
    console.error("Advisory API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate AI advisory",
      },
      { status: 500 }
    );
  }
}
