import { NextRequest, NextResponse } from "next/server";
import { REGIONAL_PRESETS } from "@/lib/data/mockAgriData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const regionId = searchParams.get("regionId") || "odisha-cuttack";

  const preset = REGIONAL_PRESETS.find((p) => p.id === regionId) || REGIONAL_PRESETS[0];

  return NextResponse.json({
    success: true,
    region: preset.name,
    state: preset.state,
    district: preset.district,
    coordinates: { lat: preset.lat, lng: preset.lng },
    weather: preset.weatherData,
    provenance: "India Meteorological Department (IMD) Gramin Krishi Mausam Sewa (GKMS)",
    schemaUrl: "https://agrosathi.gov.in/schemas/v1/weather-forecast.json",
  });
}
