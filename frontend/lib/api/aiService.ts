/**
 * AgroSathi AI Client & Service Gateway
 * Connects frontend views to Node/Next API gateway and Python FastAPI microservices.
 */

const AI_MICROSERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

export interface CropPredictParams {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  state?: string;
  season?: string;
}

export interface YieldPredictParams {
  crop: string;
  state?: string;
  season?: string;
  soil_type?: string;
  area_ha?: number;
  annual_rainfall_mm?: number;
  mean_temperature_c?: number;
  fertilizer_n_kg_ha?: number;
  fertilizer_p_kg_ha?: number;
  fertilizer_k_kg_ha?: number;
  irrigation_percent?: number;
}

export interface DiseasePredictParams {
  cropHint?: string;
  imageBase64?: string;
  state?: string;
  language?: string;
}

export interface SoilAnalyzeParams {
  nitrogen_kg_ha: number;
  phosphorus_kg_ha: number;
  potassium_kg_ha: number;
  organic_carbon_percent: number;
  ph: number;
  electrical_conductivity_ds_m?: number;
  moisture_percent?: number;
  soil_type?: string;
}

export interface IrrigationRecommendParams {
  soil_moisture_percent: number;
  crop: string;
  crop_stage?: string;
  soil_type?: string;
  temperature_c: number;
  humidity_percent: number;
  rainfall_forecast_24h_mm?: number;
  rainfall_forecast_48h_mm?: number;
}

export interface CropStressParams {
  ndvi: number;
  ndwi?: number;
  surface_temperature_c?: number;
  soil_moisture_percent?: number;
  crop?: string;
}

// 1. Predict Crop Suitability
export async function fetchCropPrediction(params: CropPredictParams) {
  try {
    const res = await fetch('/api/predict/crop', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error('Crop prediction fetch error:', err);
    throw err;
  }
}

// 2. Predict Yield
export async function fetchYieldPrediction(params: YieldPredictParams) {
  try {
    const res = await fetch('/api/predict/yield', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error('Yield prediction fetch error:', err);
    throw err;
  }
}

// 3. Diagnose Crop Leaf Disease
export async function fetchDiseaseDiagnostic(params: DiseasePredictParams) {
  try {
    const res = await fetch('/api/predict/disease', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error('Disease diagnostic fetch error:', err);
    throw err;
  }
}

// 4. Analyze Soil Health
export async function fetchSoilAnalysis(params: SoilAnalyzeParams) {
  try {
    const res = await fetch('/api/predict/soil', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error('Soil analysis fetch error:', err);
    throw err;
  }
}

// 5. Recommend Irrigation
export async function fetchIrrigationRecommendation(params: IrrigationRecommendParams) {
  try {
    const res = await fetch('/api/predict/irrigation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error('Irrigation recommendation fetch error:', err);
    throw err;
  }
}

// 6. Analyze Remote Sensing / Satellite Stress
export async function fetchCropStress(params: CropStressParams) {
  try {
    const res = await fetch('/api/predict/stress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error('Crop stress fetch error:', err);
    throw err;
  }
}
