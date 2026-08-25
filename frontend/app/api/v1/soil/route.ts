import { NextRequest, NextResponse } from "next/server";
import { REGIONAL_PRESETS } from "@/lib/data/mockAgriData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const state = searchParams.get("state");

  const soilDataList = REGIONAL_PRESETS.map((p) => ({
    regionId: p.id,
    regionName: p.name,
    state: p.state,
    district: p.district,
    soilType: p.soilType,
    soilHealthScore: p.soilData.healthScore,
    rating: p.soilData.rating,
    metrics: p.soilData,
    provenance: "Soil Health Card Scheme (DAC&FW, Govt. of India)",
  }));

  let results = soilDataList;
  if (state) {
    results = results.filter((s) => s.state.toLowerCase() === state.toLowerCase());
  }

  return NextResponse.json({
    success: true,
    totalRecords: results.length,
    data: results,
    schemaUrl: "https://agrosathi.gov.in/schemas/v1/soil-card.json",
  });
}
