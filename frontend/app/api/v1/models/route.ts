import { NextRequest, NextResponse } from "next/server";
import { REUSABLE_AI_MODELS } from "@/lib/data/mockAgriData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  let filtered = [...REUSABLE_AI_MODELS];
  if (category) {
    filtered = filtered.filter((m) => m.category.toLowerCase().includes(category.toLowerCase()));
  }

  return NextResponse.json({
    success: true,
    totalModels: filtered.length,
    models: filtered,
    governance: "Open Digital Public Good Model Registry (India)",
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, version, ownerStateOrg, category, supportedCrops, targetAgroZone, accuracyMetric, inputSchema, outputSchema } = body;

    if (!name || !ownerStateOrg || !accuracyMetric) {
      return NextResponse.json({ success: false, error: "Missing required model metadata" }, { status: 400 });
    }

    const newModel = {
      id: `model-${Date.now()}`,
      name,
      version: version || "v1.0.0",
      ownerStateOrg,
      category: category || "Disease Vision",
      supportedCrops: supportedCrops || ["General Crops"],
      targetAgroZone: targetAgroZone || "Pan-India",
      accuracyMetric,
      inputSchema: inputSchema || "{}",
      outputSchema: outputSchema || "{}",
      status: "Validated",
      apiEndpoint: `/api/v1/models/custom-${Date.now()}/predict`,
      lastUpdated: new Date().toISOString().split("T")[0],
      totalInferences: 0,
      license: "Digital Public Good",
    };

    return NextResponse.json({
      success: true,
      message: "AI Model successfully registered to National Digital Agriculture Registry",
      registeredModel: newModel,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
