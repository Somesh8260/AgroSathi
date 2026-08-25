import { NextRequest, NextResponse } from "next/server";
import { FEDERATED_STATES_DATA, REUSABLE_AI_MODELS } from "@/lib/data/mockAgriData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || "overview";

  if (type === "schemas") {
    return NextResponse.json({
      success: true,
      standardVersion: "AgriDPI-Schema-v2.1",
      dataGovernance: "National Digital Agriculture Blueprint (NDEAR / DPG Standards)",
      schemas: {
        FarmerProfileSchema: {
          $id: "https://agrosathi.gov.in/schemas/v1/farmer.json",
          type: "object",
          required: ["id", "state", "district", "farmSizeAcres", "primaryCrop", "soilHealthScore"],
          properties: {
            id: { type: "string" },
            state: { type: "string" },
            district: { type: "string" },
            farmSizeAcres: { type: "number" },
            primaryCrop: { type: "string" },
            soilHealthScore: { type: "number", minimum: 0, maximum: 100 },
          },
        },
        SoilHealthCardSchema: {
          $id: "https://agrosathi.gov.in/schemas/v1/soil-card.json",
          type: "object",
          required: ["ph", "nitrogenKgPerHa", "phosphorusKgPerHa", "potassiumKgPerHa", "organicCarbonPercent"],
          properties: {
            ph: { type: "number", minimum: 3.5, maximum: 10.5 },
            nitrogenKgPerHa: { type: "number" },
            phosphorusKgPerHa: { type: "number" },
            potassiumKgPerHa: { type: "number" },
            organicCarbonPercent: { type: "number" },
            moisturePercent: { type: "number" },
          },
        },
        SatelliteTelemetrySchema: {
          $id: "https://agrosathi.gov.in/schemas/v1/satellite-telemetry.json",
          type: "object",
          required: ["ndvi", "ndwi", "soilMoistureIndex", "fieldStressScore", "capturedDate"],
          properties: {
            ndvi: { type: "number", minimum: -1, maximum: 1 },
            ndwi: { type: "number", minimum: -1, maximum: 1 },
            soilMoistureIndex: { type: "number", minimum: 0, maximum: 1 },
            fieldStressScore: { type: "number", minimum: 0, maximum: 100 },
            capturedDate: { type: "string" },
          },
        },
        CrossStateModelExchangeSchema: {
          $id: "https://agrosathi.gov.in/schemas/v1/ai-model-registry.json",
          type: "object",
          required: ["modelId", "version", "ownerStateOrg", "accuracyMetric", "apiEndpoint"],
          properties: {
            modelId: { type: "string" },
            version: { type: "string" },
            ownerStateOrg: { type: "string" },
            accuracyMetric: { type: "string" },
            apiEndpoint: { type: "string" },
          },
        },
      },
    });
  }

  return NextResponse.json({
    success: true,
    platform: "AgroSathi AI — Interoperable Digital Agriculture Network (DPG)",
    federationStatus: "Synchronized",
    totalConnectedStates: FEDERATED_STATES_DATA.length,
    activeReusableModels: REUSABLE_AI_MODELS.length,
    totalFarmsDigitallyServed: FEDERATED_STATES_DATA.reduce((acc, s) => acc + s.totalFarmsRegistered, 0),
    states: FEDERATED_STATES_DATA,
    models: REUSABLE_AI_MODELS,
    availableEndpoints: [
      { method: "GET", path: "/api/v1/crops", description: "Query crop suitability and regenerative rotation records" },
      { method: "GET", path: "/api/v1/soil", description: "Retrieve regional soil nutrient averages and health benchmarks" },
      { method: "GET", path: "/api/v1/weather", description: "Fetch hyper-local weather intelligence & alerts" },
      { method: "GET", path: "/api/v1/models", description: "Browse and register federated AI agricultural models" },
      { method: "POST", path: "/api/advisory", description: "Generate multimodal AI agro-advisory from farm signals" },
      { method: "POST", path: "/api/disease/detect", description: "Computer vision leaf disease diagnostic tool" },
    ],
  });
}
