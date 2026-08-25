import { NextRequest, NextResponse } from "next/server";
import { generateGeminiContent } from "@/lib/gemini";
import { Type } from "@google/genai";

function generateFallbackCropRecommendations(params: any) {
  const { state = "Odisha", district = "Cuttack", season = "Kharif", soilData } = params;
  const nitrogen = soilData?.nitrogenKgPerHa || 220;

  return {
    agroZoneAnalysis: `Field in ${district}, ${state} features alluvial/loam soil profile (pH ${soilData?.ph || 6.5}) during ${season} season. High potential for integrated cereal-pulse intercropping and climate-resilient coarse grains.`,
    recommendedCrops: [
      {
        cropName: "Finger Millet / Ragi (Eleusine coracana)",
        scientificName: "Eleusine coracana",
        variety: "Bhairabi / GPU-28 / VL-Mandua 352",
        suitabilityScore: 94,
        season: season,
        durationDays: 105,
        estimatedYieldQuintalPerAcre: 14,
        waterRequirement: "Low",
        soilCompatibility: "Thrives in pH 5.5 to 7.5; tolerant to mild soil acidity and low nitrogen",
        marketDemandPrice: "MSP: ₹4,290/quintal; high demand through Odisha Millets Mission / PDS procurement",
        nitrogenFixing: false,
        regenerativeRole: "Extensive fibrous root structure improves soil aggregation; reduces water footprint by 65% compared to paddy.",
        intercroppingPairs: [
          "Ragi + Pigeonpea (Arhar) in 4:2 ratio",
          "Ragi + Black Gram (Urad) in 3:1 ratio",
        ],
        whyRecommended: [
          "Super climate resilience against dry spells and erratic monsoon precipitation",
          "Government assured procurement under state Millet Missions",
          "Low synthetic fertilizer requirement — thrives with Jeevamrutha and FYM",
        ],
        risksAndMitigation: "Susceptible to blast in humid spells; treat seeds with Pseudomonas @ 10g/kg.",
      },
      {
        cropName: "Pigeonpea / Red Gram (Cajanus cajan)",
        scientificName: "Cajanus cajan",
        variety: "ICPH 2740 / UPAS 120 / Maruti",
        suitabilityScore: 91,
        season: season,
        durationDays: 140,
        estimatedYieldQuintalPerAcre: 8,
        waterRequirement: "Low",
        soilCompatibility: "Deep well-drained loam; breaks subsoil hardpan with deep taproot system",
        marketDemandPrice: "MSP: ₹7,550/quintal; consistent domestic shortage and high market rates",
        nitrogenFixing: true,
        regenerativeRole: `Fixes 40-70 kg atmospheric N/ha, directly correcting local nitrogen deficiency (${nitrogen} kg/ha). Tap roots mine phosphorus from deep soil horizons.`,
        intercroppingPairs: [
          "Red Gram + Finger Millet (4:2)",
          "Red Gram + Groundnut (1:5)",
        ],
        whyRecommended: [
          "Biological nitrogen fixation restores depleted soil health naturally",
          "High market value with minimal irrigation requirement",
          "Stalks provide clean biomass fuel and carbon mulch",
        ],
        risksAndMitigation: "Pod borer (Helicoverpa) at flowering; install 5 pheromone traps/acre and spray NPV @ 250 LE/ha.",
      },
      {
        cropName: "Green Gram / Moong (Vigna radiata)",
        scientificName: "Vigna radiata",
        variety: "IPM 02-03 / Samrat / Virat",
        suitabilityScore: 88,
        season: season,
        durationDays: 65,
        estimatedYieldQuintalPerAcre: 6,
        waterRequirement: "Low",
        soilCompatibility: "Well-drained sandy loam; ideal short-duration catch crop",
        marketDemandPrice: "MSP: ₹8,682/quintal; highest MSP among kharif pulses",
        nitrogenFixing: true,
        regenerativeRole: "Ultra-short 60-day cycle leaves substantial nitrogen-rich root biomass (35 kg N/ha) for succeeding Rabi crops.",
        intercroppingPairs: [
          "Green Gram + Maize (2:1)",
          "Green Gram + Cotton (2:1)",
        ],
        whyRecommended: [
          "Fits neatly between primary crop seasons as a revenue-generating soil conditioner",
          "Top-tier market price with guaranteed government procurement",
        ],
        risksAndMitigation: "Yellow Mosaic Virus; plant YMV-resistant varieties and control whiteflies with yellow sticky traps.",
      },
      {
        cropName: "Sesamum / Til (Sesamum indicum)",
        scientificName: "Sesamum indicum",
        variety: "Prachi / Swetha / TMV 7",
        suitabilityScore: 85,
        season: season,
        durationDays: 85,
        estimatedYieldQuintalPerAcre: 4,
        waterRequirement: "Low",
        soilCompatibility: "Light to medium loam; highly drought-hardy",
        marketDemandPrice: "MSP: ₹9,267/quintal; exceptional cash export demand for high-oil seeds",
        nitrogenFixing: false,
        regenerativeRole: "Deep root system loosens compact soils; leaf drop enriches surface organic matter.",
        intercroppingPairs: [
          "Sesamum + Red Gram (3:1)",
          "Sesamum + Green Gram (2:2)",
        ],
        whyRecommended: [
          "Very high market realization per quintal",
          "Thrives under rainfed conditions with zero supplemental irrigation",
        ],
        risksAndMitigation: "Phyllody vector leafhopper; spray neem oil (10,000 ppm) at 20 and 40 days after sowing.",
      },
    ],
    soilRestorationAdvice: `To replenish current low Available Nitrogen (${nitrogen} kg/ha) and enhance Organic Carbon, dedicate at least 30-40% of the farm acreage to leguminous Red Gram or Green Gram, and intercrop with Millets using bio-fertilizer seed inoculation (Rhizobium + PSB).`,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      state = "Odisha",
      district = "Cuttack",
      season = "Kharif",
      waterAvailability = "Medium",
      soilData,
      farmingGoal = "Balanced Yield and Regenerative Soil Health",
      language = "en",
    } = body;

    const prompt = `
You are AgroSathi AI, an agricultural expert for Indian Agro-Climatic Zones and Regenerative Cropping Systems.
Recommend the top 4 best-suited crops and intercropping/rotational strategies for a farmer in India based on the following verified parameters:

PARAMETERS:
- State & District: ${district}, ${state}
- Target Sowing Season: ${season} (Kharif / Rabi / Zaid)
- Water Availability: ${waterAvailability}
- Soil pH: ${soilData?.ph || 6.5}
- Soil Type: ${soilData?.soilType || "Alluvial Loam"}
- Available Nitrogen: ${soilData?.nitrogenKgPerHa || 220} kg/ha
- Available Phosphorus: ${soilData?.phosphorusKgPerHa || 16} kg/ha
- Available Potassium: ${soilData?.potassiumKgPerHa || 200} kg/ha
- Soil Organic Carbon: ${soilData?.organicCarbonPercent || 0.50}%
- Soil Moisture: ${soilData?.moisturePercent || 30}%
- Primary Farming Goal: ${farmingGoal}
- Language: ${language}

REQUIREMENTS:
1. Recommend 4 specific crops (include at least one high-value crop, one climate-resilient millet/pseudo-cereal, and one nitrogen-fixing pulse/legume).
2. For each crop, calculate a suitability score (0-100), duration in days, expected yield, and current MSP/market price range in INR.
3. Highlight the "Regenerative Role" (e.g. atmospheric nitrogen fixation, low water footprint, deep root aeration, stubble carbon retention).
4. Suggest compatible intercropping pairs (e.g. Maize + Cowpea, Ragi + Redgram, Mustard + Chickpea).
5. Provide clear, explainable bullets detailing "Why this crop is recommended" based on the farmer's soil and climate constraints.

Return valid JSON adhering to the schema.
`;

    try {
      const { text: jsonText } = await generateGeminiContent({
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              agroZoneAnalysis: { type: Type.STRING },
              recommendedCrops: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    cropName: { type: Type.STRING },
                    scientificName: { type: Type.STRING },
                    variety: { type: Type.STRING },
                    suitabilityScore: { type: Type.NUMBER },
                    season: { type: Type.STRING },
                    durationDays: { type: Type.NUMBER },
                    estimatedYieldQuintalPerAcre: { type: Type.NUMBER },
                    waterRequirement: { type: Type.STRING, description: "Low, Medium, or High" },
                    soilCompatibility: { type: Type.STRING },
                    marketDemandPrice: { type: Type.STRING },
                    nitrogenFixing: { type: Type.BOOLEAN },
                    regenerativeRole: { type: Type.STRING },
                    intercroppingPairs: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    whyRecommended: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    risksAndMitigation: { type: Type.STRING },
                  },
                  required: [
                    "cropName",
                    "variety",
                    "suitabilityScore",
                    "season",
                    "durationDays",
                    "waterRequirement",
                    "nitrogenFixing",
                    "regenerativeRole",
                    "whyRecommended",
                  ],
                },
              },
              soilRestorationAdvice: { type: Type.STRING },
            },
            required: ["agroZoneAnalysis", "recommendedCrops", "soilRestorationAdvice"],
          },
        },
      });

      const parsed = JSON.parse(jsonText || "{}");
      return NextResponse.json({ success: true, data: parsed });
    } catch (geminiErr: any) {
      console.warn("Gemini crop recommendation failed, using agro-zone fallback:", geminiErr?.message);
      const fallbackData = generateFallbackCropRecommendations(body);
      return NextResponse.json({ success: true, data: fallbackData, isFallback: true });
    }
  } catch (error: any) {
    console.error("Crop Recommendation API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate crop recommendations",
      },
      { status: 500 }
    );
  }
}
