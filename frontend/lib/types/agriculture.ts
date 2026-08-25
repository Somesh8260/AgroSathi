export type LanguageCode = 'en' | 'hi' | 'or' | 'mr' | 'te' | 'bn' | 'ta' | 'pa';

export type UserRole = 'farmer' | 'officer' | 'researcher' | 'state_admin';

export interface LocationData {
  state: string;
  district: string;
  subDistrict?: string;
  village?: string;
  lat: number;
  lng: number;
  agroClimaticZone: string;
  elevationMeters: number;
}

export interface SoilHealthData {
  ph: number;
  nitrogenKgPerHa: number; // Low < 280, Medium 280-560, High > 560
  phosphorusKgPerHa: number; // Low < 10, Medium 10-25, High > 25
  potassiumKgPerHa: number; // Low < 110, Medium 110-280, High > 280
  organicCarbonPercent: number; // Low < 0.5, Medium 0.5-0.75, High > 0.75
  moisturePercent: number;
  soilType: string; // Alluvial, Black/Regur, Red & Yellow, Laterite, Arid/Sandy
  zincPpm?: number;
  ironPpm?: number;
  boronPpm?: number;
  electricalConductivity?: number; // dS/m
  healthScore: number; // 0 - 100
  rating: 'Degraded' | 'Moderate' | 'Good' | 'Optimal';
  testedDate: string;
  labReportId?: string;
}

export interface WeatherDay {
  date: string;
  dayName: string;
  tempMaxC: number;
  tempMinC: number;
  rainfallMm: number;
  rainfallProbability: number;
  humidityPercent: number;
  windSpeedKmh: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Rainy' | 'Heavy Thunderstorm' | 'Overcast' | 'Drizzle';
  advisoryAlert?: string;
  alertSeverity?: 'info' | 'warning' | 'critical';
}

export interface WeatherForecastData {
  current: {
    tempC: number;
    feelsLikeC: number;
    humidityPercent: number;
    windSpeedKmh: number;
    rainfallPast24hMm: number;
    uvIndex: number;
    soilMoistureSurfacePercent: number;
    condition: string;
    updatedAt: string;
  };
  forecast: WeatherDay[];
  alerts: Array<{
    id: string;
    title: string;
    description: string;
    severity: 'info' | 'warning' | 'critical';
    actionRequired: string;
    validUntil: string;
  }>;
}

export interface SatelliteIndexData {
  ndvi: number; // -1 to 1 (Healthy > 0.6, Moderate 0.3 - 0.6, Stressed < 0.3)
  ndwi: number; // Water index
  evi: number; // Enhanced vegetation
  soilMoistureIndex: number; // 0 to 1
  canopyTemperatureC: number;
  cloudCoverPercent: number;
  capturedDate: string;
  satellitePlatform: 'Sentinel-2' | 'Landsat-9' | 'Resourcesat-2A' | 'EOS-04';
  resolutionMeters: number;
  fieldStressScore: number; // 0-100 (0=no stress, 100=extreme stress)
  stressStatus: 'Healthy' | 'Moderate Stress' | 'Severe Stress';
  zones: Array<{
    id: string;
    name: string;
    ndvi: number;
    status: 'Healthy' | 'Moderate Stress' | 'Severe Stress';
    stressCause: string;
    areaHectares: number;
    center: [number, number];
  }>;
  historicalTrend: Array<{
    date: string;
    ndvi: number;
    moisture: number;
  }>;
}

export interface FarmerProfile {
  id: string;
  name: string;
  phone: string;
  location: LocationData;
  farmSizeAcres: number;
  primaryCrop: string;
  currentSeason: 'Kharif' | 'Rabi' | 'Zaid';
  cropStage: 'Sowing' | 'Vegetative' | 'Flowering' | 'Maturity' | 'Harvesting';
  irrigationType: 'Canal' | 'Borewell' | 'Rainfed' | 'Drip / Sprinkler';
  farmingPractice: 'Conventional' | 'Regenerative / Natural' | 'Organic' | 'Integrated';
  preferredLanguage: LanguageCode;
  soilData: SoilHealthData;
  satelliteData: SatelliteIndexData;
  kisanCreditCard: boolean;
  soilHealthCardNumber: string;
}

export interface AgroAdvisoryItem {
  id: string;
  category: 'irrigation' | 'fertilizer' | 'pest_disease' | 'weather_risk' | 'soil_care' | 'regenerative';
  title: string;
  recommendation: string;
  urgency: 'high' | 'medium' | 'low';
  scientificReason: string;
  regenerativeTip?: string;
  evidence: {
    satelliteSignal?: string;
    soilFactor?: string;
    weatherFactor?: string;
    cropStageFactor?: string;
  };
  actions: string[];
  disclaimer?: string;
}

export interface CropRecommendation {
  cropName: string;
  scientificName: string;
  variety: string;
  suitabilityScore: number; // 0 - 100
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'All-season';
  durationDays: number;
  estimatedYieldQuintalPerAcre: number;
  waterRequirement: 'Low' | 'Medium' | 'High';
  soilCompatibility: string;
  marketDemandPrice: string;
  nitrogenFixing: boolean;
  regenerativeRole: string; // e.g. "Nitrogen fixing legume", "Deep taproot soil aerator", "Low water drought resilient"
  intercroppingPairs: string[];
  whyRecommended: string[];
  risksAndMitigation: string;
}

export interface DiseaseDetectionResult {
  cropName: string;
  diseaseName: string;
  scientificName?: string;
  confidenceScore: number; // 0 - 100%
  severity: 'Mild' | 'Moderate' | 'Severe' | 'Healthy';
  affectedAreaPercent: number;
  symptoms: string[];
  causes: string[];
  biologicalOrganicControl: string[];
  chemicalControlSafe: string[];
  preventiveMeasures: string[];
  warningNote: string;
  disclaimer: string;
}

export interface ReusableAIModel {
  id: string;
  name: string;
  version: string;
  ownerStateOrg: string; // e.g. "ICAR-CRRI Odisha", "MPKV Rahuri Maharashtra", "PAU Ludhiana Punjab"
  category: 'Disease Vision' | 'Soil Predictor' | 'Drought Risk' | 'Yield Forecast' | 'Irrigation AI';
  supportedCrops: string[];
  targetAgroZone: string;
  accuracyMetric: string;
  inputSchema: string;
  outputSchema: string;
  status: 'Validated' | 'Active Production' | 'Experimental';
  apiEndpoint: string;
  lastUpdated: string;
  totalInferences: number;
  license: string; // Open DPG / Open Government Data
}

export interface StateDataExchangeRecord {
  stateName: string;
  stateCode: string;
  totalFarmsRegistered: number;
  sharedDatasetsCount: number;
  activeAIModels: number;
  averageSoilHealthScore: number;
  currentMajorCrops: string[];
  climateRiskIndex: 'Low' | 'Moderate' | 'High';
  apiHealthStatus: 'Online' | 'Synchronized' | 'Syncing';
  lastFederationSync: string;
  connectedDataCategories: string[];
}
