import { NextRequest, NextResponse } from "next/server";
import { REGENERATIVE_CROP_CATALOGUE } from "@/lib/data/mockAgriData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const season = searchParams.get("season");
  const nitrogenFixing = searchParams.get("nitrogenFixing");

  let crops = [...REGENERATIVE_CROP_CATALOGUE];
  if (season) {
    crops = crops.filter((c) => c.season.toLowerCase() === season.toLowerCase());
  }
  if (nitrogenFixing !== null && nitrogenFixing !== undefined && nitrogenFixing !== "") {
    const isN = nitrogenFixing === "true";
    crops = crops.filter((c) => c.nitrogenFixing === isN);
  }

  return NextResponse.json({
    success: true,
    totalRecords: crops.length,
    crops,
    schemaUrl: "https://agrosathi.gov.in/schemas/v1/crop-catalogue.json",
  });
}
