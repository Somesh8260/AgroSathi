import {
  FarmerProfile,
  LocationData,
  SoilHealthData,
  WeatherForecastData,
  SatelliteIndexData,
  AgroAdvisoryItem,
  CropRecommendation,
  DiseaseDetectionResult,
  ReusableAIModel,
  StateDataExchangeRecord
} from '../types/agriculture';

export interface RegionalPreset {
  id: string;
  name: string;
  farmerName: string;
  state: string;
  district: string;
  agroZone: string;
  lat: number;
  lng: number;
  primaryCrop: string;
  season: 'Kharif' | 'Rabi' | 'Zaid';
  soilType: string;
  soilData: SoilHealthData;
  satelliteData: SatelliteIndexData;
  weatherData: WeatherForecastData;
  advisories: AgroAdvisoryItem[];
}

export const REGIONAL_PRESETS: RegionalPreset[] = [
  {
    id: 'odisha-cuttack',
    name: 'Odisha (Cuttack / Coastal Plains)',
    farmerName: 'Ramesh Chandra Pradhan',
    state: 'Odisha',
    district: 'Cuttack',
    agroZone: 'East Coast Plains & Hills (Zone 11)',
    lat: 20.4625,
    lng: 85.8828,
    primaryCrop: 'Paddy (Swarna Sub-1)',
    season: 'Kharif',
    soilType: 'Coastal Alluvial (Clay Loam)',
    soilData: {
      ph: 6.2,
      nitrogenKgPerHa: 210, // Low
      phosphorusKgPerHa: 14, // Medium
      potassiumKgPerHa: 195, // Medium
      organicCarbonPercent: 0.48, // Low
      moisturePercent: 38,
      soilType: 'Coastal Alluvial (Clay Loam)',
      zincPpm: 0.65,
      ironPpm: 12.4,
      boronPpm: 0.42,
      electricalConductivity: 0.85,
      healthScore: 68,
      rating: 'Moderate',
      testedDate: '2026-07-15',
      labReportId: 'SHC-OD-CTC-2026-8941'
    },
    satelliteData: {
      ndvi: 0.72,
      ndwi: 0.35,
      evi: 0.61,
      soilMoistureIndex: 0.65,
      canopyTemperatureC: 28.5,
      cloudCoverPercent: 12,
      capturedDate: '2026-08-22 (Sentinel-2 L2A)',
      satellitePlatform: 'Sentinel-2',
      resolutionMeters: 10,
      fieldStressScore: 18,
      stressStatus: 'Healthy',
      zones: [
        { id: 'z1', name: 'North Sector (Paddy)', ndvi: 0.76, status: 'Healthy', stressCause: 'Normal vegetative vigorous growth', areaHectares: 1.2, center: [20.4635, 85.8835] },
        { id: 'z2', name: 'South-East Zone (Low lying)', ndvi: 0.64, status: 'Moderate Stress', stressCause: 'Submergence risk after recent cyclonic depression rain', areaHectares: 0.8, center: [20.4615, 85.8820] },
        { id: 'z3', name: 'Western Ridge (Vegetable Bund)', ndvi: 0.71, status: 'Healthy', stressCause: 'Stable canopy development', areaHectares: 0.5, center: [20.4628, 85.8810] }
      ],
      historicalTrend: [
        { date: 'Jun 15', ndvi: 0.28, moisture: 0.32 },
        { date: 'Jul 01', ndvi: 0.42, moisture: 0.58 },
        { date: 'Jul 15', ndvi: 0.56, moisture: 0.62 },
        { date: 'Aug 01', ndvi: 0.68, moisture: 0.70 },
        { date: 'Aug 15', ndvi: 0.74, moisture: 0.66 },
        { date: 'Aug 22', ndvi: 0.72, moisture: 0.65 }
      ]
    },
    weatherData: {
      current: {
        tempC: 31,
        feelsLikeC: 36,
        humidityPercent: 82,
        windSpeedKmh: 14,
        rainfallPast24hMm: 8.5,
        uvIndex: 7,
        soilMoistureSurfacePercent: 42,
        condition: 'Humid & Overcast',
        updatedAt: '12 mins ago (IMD Bhubaneswar Doppler radar)'
      },
      forecast: [
        { date: '2026-08-24', dayName: 'Today', tempMaxC: 32, tempMinC: 26, rainfallMm: 12.0, rainfallProbability: 75, humidityPercent: 85, windSpeedKmh: 16, condition: 'Rainy', advisoryAlert: 'Moderate shower expected by late afternoon' },
        { date: '2026-08-25', dayName: 'Tue', tempMaxC: 31, tempMinC: 25, rainfallMm: 38.0, rainfallProbability: 90, humidityPercent: 92, windSpeedKmh: 24, condition: 'Heavy Thunderstorm', advisoryAlert: 'Deep depression in Bay of Bengal: Postpone nitrogen fertilizer application', alertSeverity: 'critical' },
        { date: '2026-08-26', dayName: 'Wed', tempMaxC: 29, tempMinC: 24, rainfallMm: 25.0, rainfallProbability: 80, humidityPercent: 88, windSpeedKmh: 18, condition: 'Rainy' },
        { date: '2026-08-27', dayName: 'Thu', tempMaxC: 32, tempMinC: 26, rainfallMm: 4.0, rainfallProbability: 40, humidityPercent: 78, windSpeedKmh: 12, condition: 'Partly Cloudy' },
        { date: '2026-08-28', dayName: 'Fri', tempMaxC: 33, tempMinC: 27, rainfallMm: 1.5, rainfallProbability: 25, humidityPercent: 74, windSpeedKmh: 10, condition: 'Sunny' },
        { date: '2026-08-29', dayName: 'Sat', tempMaxC: 34, tempMinC: 27, rainfallMm: 0.0, rainfallProbability: 10, humidityPercent: 70, windSpeedKmh: 9, condition: 'Sunny' },
        { date: '2026-08-30', dayName: 'Sun', tempMaxC: 33, tempMinC: 26, rainfallMm: 2.0, rainfallProbability: 30, humidityPercent: 72, windSpeedKmh: 11, condition: 'Partly Cloudy' }
      ],
      alerts: [
        {
          id: 'alt-od-01',
          title: 'Heavy Rainfall Warning (Bay of Bengal Depression)',
          description: 'Rainfall between 35-50mm forecasted for 25-26 August. Drainage channels must be cleared.',
          severity: 'warning',
          actionRequired: 'Postpone chemical top-dressing and open excess water bund outlets in low-lying paddy plots.',
          validUntil: '2026-08-26T23:59:00'
        }
      ]
    },
    advisories: [
      {
        id: 'adv-od-1',
        category: 'irrigation',
        title: 'Withhold Irrigation for Next 72 Hours',
        recommendation: 'Do not pump irrigation water into paddy fields. Rain forecast of ~60mm over 48h will meet all standing crop moisture demands.',
        urgency: 'high',
        scientificReason: 'Soil saturation index is already at 65% with water table elevation from recent monsoon rain.',
        regenerativeTip: 'Maintain 3-5 cm bund height to harvest rain in-situ while preventing excessive water overflow.',
        evidence: {
          satelliteSignal: 'NDWI shows optimal water reflectance (0.35)',
          soilFactor: 'Moisture at 38% (sufficient for tillering stage)',
          weatherFactor: '38mm rain predicted on Tuesday'
        },
        actions: [
          'Inspect and clear field perimeter drainage channels',
          'Keep electric/diesel water pumps switched off'
        ]
      },
      {
        id: 'adv-od-2',
        category: 'fertilizer',
        title: 'Postpone Urea Broadcasting to Prevent Nitrogen Run-off',
        recommendation: 'Soil test shows low available Nitrogen (210 kg/ha), but hold application until weather clears on Thursday.',
        urgency: 'high',
        scientificReason: 'Heavy rainfall causes rapid nitrate leaching into groundwater and surface runoff into nearby ponds.',
        regenerativeTip: 'When applying later, blend urea with Neem oil or use Azospirillum biofertilizer + vermicompost to reduce chemical dependency by 30%.',
        evidence: {
          soilFactor: 'Available N is 210 kg/ha (Deficient threshold < 280 kg/ha)',
          weatherFactor: '90% probability of rain within 24 hours'
        },
        actions: [
          'Store fertilizer bags in dry raised sheds',
          'Prepare bio-fertilizer Azospirillum slurry for weekend application'
        ]
      },
      {
        id: 'adv-od-3',
        category: 'pest_disease',
        title: 'Brown Planthopper (BPH) & Blast Monitoring',
        recommendation: 'High humidity (>85%) and overcast sky create favourable conditions for Rice Blast fungus and Planthopper buildup.',
        urgency: 'medium',
        scientificReason: 'Microclimate with RH > 85% and temp ~28-31°C accelerates Pyricularia oryzae conidia germination.',
        regenerativeTip: 'Spray fermented butter-milk (Chaach) with 5% Neem seed kernel extract (NSKE) as a safe, organic prophylactic shield.',
        evidence: {
          weatherFactor: 'Humidity sustained above 85% for 4 consecutive days',
          cropStageFactor: 'Tillering stage (35 days after transplanting)'
        },
        actions: [
          'Part crop canopy and check lower stem base for hopper nymphs',
          'Avoid excess nitrogenous fertilizer which increases succulent leaf vulnerability'
        ]
      }
    ]
  },
  {
    id: 'maharashtra-nashik',
    name: 'Maharashtra (Nashik / Onion & Cotton)',
    farmerName: 'Dnyaneshwar Shinde',
    state: 'Maharashtra',
    district: 'Nashik',
    agroZone: 'Western Plateau and Hills (Zone 9)',
    lat: 19.9975,
    lng: 73.7898,
    primaryCrop: 'Kharif Onion (Nashik Red)',
    season: 'Kharif',
    soilType: 'Medium Black (Regur / Vertisol)',
    soilData: {
      ph: 7.8,
      nitrogenKgPerHa: 245, // Low
      phosphorusKgPerHa: 22, // Medium
      potassiumKgPerHa: 340, // High
      organicCarbonPercent: 0.58, // Medium
      moisturePercent: 24,
      soilType: 'Medium Black (Regur Soil)',
      zincPpm: 0.48,
      ironPpm: 4.8,
      boronPpm: 0.65,
      electricalConductivity: 0.42,
      healthScore: 74,
      rating: 'Good',
      testedDate: '2026-06-28',
      labReportId: 'SHC-MH-NSK-2026-4412'
    },
    satelliteData: {
      ndvi: 0.65,
      ndwi: 0.18,
      evi: 0.52,
      soilMoistureIndex: 0.42,
      canopyTemperatureC: 32.1,
      cloudCoverPercent: 8,
      capturedDate: '2026-08-21 (Sentinel-2)',
      satellitePlatform: 'Sentinel-2',
      resolutionMeters: 10,
      fieldStressScore: 32,
      stressStatus: 'Moderate Stress',
      zones: [
        { id: 'z1', name: 'North Onion Plot', ndvi: 0.69, status: 'Healthy', stressCause: 'Normal bulb initiation', areaHectares: 1.5, center: [19.9985, 73.7905] },
        { id: 'z2', name: 'South Slope', ndvi: 0.54, status: 'Moderate Stress', stressCause: 'Dry soil crusting & moisture deficit', areaHectares: 1.0, center: [19.9965, 73.7890] }
      ],
      historicalTrend: [
        { date: 'Jun 20', ndvi: 0.22, moisture: 0.28 },
        { date: 'Jul 05', ndvi: 0.38, moisture: 0.45 },
        { date: 'Jul 20', ndvi: 0.52, moisture: 0.50 },
        { date: 'Aug 05', ndvi: 0.62, moisture: 0.46 },
        { date: 'Aug 21', ndvi: 0.65, moisture: 0.42 }
      ]
    },
    weatherData: {
      current: {
        tempC: 33,
        feelsLikeC: 35,
        humidityPercent: 58,
        windSpeedKmh: 18,
        rainfallPast24hMm: 0.0,
        uvIndex: 9,
        soilMoistureSurfacePercent: 22,
        condition: 'Clear & Sunny',
        updatedAt: '20 mins ago (IMD Pune Doppler)'
      },
      forecast: [
        { date: '2026-08-24', dayName: 'Today', tempMaxC: 34, tempMinC: 22, rainfallMm: 0.0, rainfallProbability: 5, humidityPercent: 55, windSpeedKmh: 16, condition: 'Sunny' },
        { date: '2026-08-25', dayName: 'Tue', tempMaxC: 35, tempMinC: 23, rainfallMm: 0.0, rainfallProbability: 10, humidityPercent: 52, windSpeedKmh: 18, condition: 'Sunny' },
        { date: '2026-08-26', dayName: 'Wed', tempMaxC: 34, tempMinC: 22, rainfallMm: 2.5, rainfallProbability: 30, humidityPercent: 60, windSpeedKmh: 14, condition: 'Partly Cloudy' },
        { date: '2026-08-27', dayName: 'Thu', tempMaxC: 33, tempMinC: 21, rainfallMm: 8.0, rainfallProbability: 60, humidityPercent: 68, windSpeedKmh: 15, condition: 'Rainy' },
        { date: '2026-08-28', dayName: 'Fri', tempMaxC: 32, tempMinC: 21, rainfallMm: 14.0, rainfallProbability: 70, humidityPercent: 75, windSpeedKmh: 16, condition: 'Rainy' },
        { date: '2026-08-29', dayName: 'Sat', tempMaxC: 31, tempMinC: 20, rainfallMm: 4.0, rainfallProbability: 40, humidityPercent: 70, windSpeedKmh: 12, condition: 'Partly Cloudy' },
        { date: '2026-08-30', dayName: 'Sun', tempMaxC: 32, tempMinC: 21, rainfallMm: 0.0, rainfallProbability: 15, humidityPercent: 62, windSpeedKmh: 11, condition: 'Sunny' }
      ],
      alerts: [
        {
          id: 'alt-mh-01',
          title: 'Dry Spell with High Solar Radiation',
          description: 'Next 48 hours dry with UV Index 9. Surface moisture declining rapidly on black vertisols.',
          severity: 'info',
          actionRequired: 'Provide light micro-drip irrigation during early morning or evening hours.',
          validUntil: '2026-08-26T18:00:00'
        }
      ]
    },
    advisories: [
      {
        id: 'adv-mh-1',
        category: 'irrigation',
        title: 'Schedule Micro-Drip Irrigation for 1.5 Hours',
        recommendation: 'Soil moisture is down to 24% with high evapotranspiration. Irrigate today evening through drip lines to preserve bulb quality.',
        urgency: 'high',
        scientificReason: 'Black soils develop surface cracks when moisture drops below 26%, causing root severance in shallow-rooted onion crops.',
        regenerativeTip: 'Apply straw or dry sugarcane trash mulching between rows to cut soil evaporation by 45%.',
        evidence: {
          satelliteSignal: 'Soil Moisture Index = 0.42, NDVI = 0.65',
          weatherFactor: 'Zero rainfall forecasted for 48h, Temp 34-35°C'
        },
        actions: [
          'Run drip system in the evening (after 5 PM) to reduce evaporation losses',
          'Check drippers for salt clogging'
        ]
      },
      {
        id: 'adv-mh-2',
        category: 'pest_disease',
        title: 'Thrips & Purple Blotch Preventive Vigilance',
        recommendation: 'Warm, dry weather is ideal for Onion Thrips (Thrips tabaci) multiplication in leaf axils.',
        urgency: 'medium',
        scientificReason: 'Temperature between 30-34°C with dry humidity causes thrips lifecycle acceleration to under 14 days.',
        regenerativeTip: 'Install blue & yellow sticky traps (15 traps/acre) and spray Dashaparni Kashayam or 10,000 ppm Neem oil (3 ml/L).',
        evidence: {
          cropStageFactor: 'Vegetative bulb enlargement stage (45-50 DAT)'
        },
        actions: [
          'Install sticky traps along field perimeter',
          'Inspect inner leaf whorls for silver speckling'
        ]
      }
    ]
  },
  {
    id: 'punjab-ludhiana',
    name: 'Punjab (Ludhiana / Paddy & Wheat Belt)',
    farmerName: 'Gurpreet Singh Dhillon',
    state: 'Punjab',
    district: 'Ludhiana',
    agroZone: 'Trans-Gangetic Plains (Zone 6)',
    lat: 30.9010,
    lng: 75.8573,
    primaryCrop: 'Basmati Paddy (PR-126)',
    season: 'Kharif',
    soilType: 'Indo-Gangetic Alluvial (Sandy Loam)',
    soilData: {
      ph: 8.1,
      nitrogenKgPerHa: 220, // Low
      phosphorusKgPerHa: 32, // High (due to history of DAP)
      potassiumKgPerHa: 180, // Medium
      organicCarbonPercent: 0.38, // Very Low (stubble burning legacy)
      moisturePercent: 32,
      soilType: 'Indo-Gangetic Alluvial',
      zincPpm: 0.52,
      ironPpm: 5.2,
      boronPpm: 0.48,
      electricalConductivity: 0.38,
      healthScore: 62,
      rating: 'Moderate',
      testedDate: '2026-05-18',
      labReportId: 'SHC-PB-LDH-2026-1092'
    },
    satelliteData: {
      ndvi: 0.78,
      ndwi: 0.40,
      evi: 0.68,
      soilMoistureIndex: 0.58,
      canopyTemperatureC: 30.2,
      cloudCoverPercent: 5,
      capturedDate: '2026-08-23 (Sentinel-2)',
      satellitePlatform: 'Sentinel-2',
      resolutionMeters: 10,
      fieldStressScore: 15,
      stressStatus: 'Healthy',
      zones: [
        { id: 'z1', name: 'Main Basmati Block', ndvi: 0.81, status: 'Healthy', stressCause: 'Excellent canopy coverage', areaHectares: 3.0, center: [30.9020, 75.8580] },
        { id: 'z2', name: 'Pumping Tube-well Head Sector', ndvi: 0.74, status: 'Healthy', stressCause: 'Good moisture equilibrium', areaHectares: 2.0, center: [30.9000, 75.8560] }
      ],
      historicalTrend: [
        { date: 'Jun 25', ndvi: 0.30, moisture: 0.35 },
        { date: 'Jul 10', ndvi: 0.48, moisture: 0.65 },
        { date: 'Jul 25', ndvi: 0.66, moisture: 0.60 },
        { date: 'Aug 10', ndvi: 0.76, moisture: 0.59 },
        { date: 'Aug 23', ndvi: 0.78, moisture: 0.58 }
      ]
    },
    weatherData: {
      current: {
        tempC: 34,
        feelsLikeC: 39,
        humidityPercent: 68,
        windSpeedKmh: 12,
        rainfallPast24hMm: 0.0,
        uvIndex: 8,
        soilMoistureSurfacePercent: 30,
        condition: 'Hazy Sun',
        updatedAt: '15 mins ago (PAU Ludhiana Agro-Met)'
      },
      forecast: [
        { date: '2026-08-24', dayName: 'Today', tempMaxC: 35, tempMinC: 27, rainfallMm: 0.0, rainfallProbability: 10, humidityPercent: 65, windSpeedKmh: 12, condition: 'Sunny' },
        { date: '2026-08-25', dayName: 'Tue', tempMaxC: 36, tempMinC: 27, rainfallMm: 0.0, rainfallProbability: 15, humidityPercent: 62, windSpeedKmh: 14, condition: 'Sunny' },
        { date: '2026-08-26', dayName: 'Wed', tempMaxC: 35, tempMinC: 26, rainfallMm: 3.0, rainfallProbability: 35, humidityPercent: 68, windSpeedKmh: 15, condition: 'Partly Cloudy' },
        { date: '2026-08-27', dayName: 'Thu', tempMaxC: 33, tempMinC: 25, rainfallMm: 18.0, rainfallProbability: 75, humidityPercent: 78, windSpeedKmh: 16, condition: 'Rainy', advisoryAlert: 'Monsoon surge: Save tube-well electricity and groundwater', alertSeverity: 'info' },
        { date: '2026-08-28', dayName: 'Fri', tempMaxC: 32, tempMinC: 25, rainfallMm: 12.0, rainfallProbability: 65, humidityPercent: 76, windSpeedKmh: 13, condition: 'Rainy' },
        { date: '2026-08-29', dayName: 'Sat', tempMaxC: 34, tempMinC: 26, rainfallMm: 0.0, rainfallProbability: 20, humidityPercent: 68, windSpeedKmh: 11, condition: 'Sunny' },
        { date: '2026-08-30', dayName: 'Sun', tempMaxC: 35, tempMinC: 26, rainfallMm: 0.0, rainfallProbability: 10, humidityPercent: 64, windSpeedKmh: 10, condition: 'Sunny' }
      ],
      alerts: [
        {
          id: 'alt-pb-01',
          title: 'Groundwater Conservation Window',
          description: 'Incoming rain shower on Thursday-Friday (30mm cumulative). Delay deep tube-well pumping.',
          severity: 'info',
          actionRequired: 'Adopt Alternate Wetting & Drying (AWD) water management.',
          validUntil: '2026-08-28T18:00:00'
        }
      ]
    },
    advisories: [
      {
        id: 'adv-pb-1',
        category: 'regenerative',
        title: 'Prepare In-Situ Paddy Straw Management Plan for Rabi',
        recommendation: 'Soil organic carbon is critically low (0.38%). Use Happy Seeder or Super Seeder for wheat sowing without burning straw.',
        urgency: 'high',
        scientificReason: 'Burning 1 ton of straw destroys 5.5 kg N, 2.3 kg P, 25 kg K, and 1.2 kg S while killing beneficial soil mycorrhiza.',
        regenerativeTip: 'Incorporate Pusa Bio-Decomposer or Trichoderma fungal consortia to convert stubble into 0.25% organic humus in 25 days.',
        evidence: {
          soilFactor: 'Organic Carbon = 0.38% (Critically low, national average is 0.54%)'
        },
        actions: [
          'Pre-book CRM subsidy machine (Happy Seeder/Smart Seeder) on Punjab Agriculture Portal',
          'Procure bio-decomposer capsules from PAU extension window'
        ]
      },
      {
        id: 'adv-pb-2',
        category: 'fertilizer',
        title: 'Zero DAP Needed; Focus on Zinc Sulphate Foliar Spray',
        recommendation: 'Available phosphorus is already high (32 kg/ha). Apply 0.5% Zinc Sulphate + 2% Urea foliar spray instead of soil chemical broadcasting.',
        urgency: 'medium',
        scientificReason: 'High soil pH (8.1) causes zinc fixation, leading to Khaira disease symptoms in high-yielding Basmati.',
        evidence: {
          soilFactor: 'P = 32 kg/ha (Excess), Zn = 0.52 ppm (Deficient threshold < 0.6 ppm)'
        },
        actions: [
          'Dissolve 1 kg Zinc Sulphate (21%) + 4 kg Urea in 200 L water per acre for foliar spray'
        ]
      }
    ]
  },
  {
    id: 'karnataka-mandya',
    name: 'Karnataka (Mandya / Sugarcane & Ragi)',
    farmerName: 'Basavaraju K.',
    state: 'Karnataka',
    district: 'Mandya',
    agroZone: 'Southern Plateau & Hills (Zone 10)',
    lat: 12.5218,
    lng: 76.8951,
    primaryCrop: 'Finger Millet (Ragi - GPU 28)',
    season: 'Kharif',
    soilType: 'Red Sandy Loam (Alfisol)',
    soilData: {
      ph: 6.5,
      nitrogenKgPerHa: 260,
      phosphorusKgPerHa: 18,
      potassiumKgPerHa: 210,
      organicCarbonPercent: 0.62,
      moisturePercent: 28,
      soilType: 'Red Sandy Loam',
      zincPpm: 0.72,
      ironPpm: 9.8,
      boronPpm: 0.55,
      electricalConductivity: 0.22,
      healthScore: 82,
      rating: 'Optimal',
      testedDate: '2026-07-02',
      labReportId: 'SHC-KA-MDY-2026-3180'
    },
    satelliteData: {
      ndvi: 0.70,
      ndwi: 0.28,
      evi: 0.58,
      soilMoistureIndex: 0.50,
      canopyTemperatureC: 27.8,
      cloudCoverPercent: 15,
      capturedDate: '2026-08-22 (Sentinel-2)',
      satellitePlatform: 'Sentinel-2',
      resolutionMeters: 10,
      fieldStressScore: 12,
      stressStatus: 'Healthy',
      zones: [
        { id: 'z1', name: 'Ragi Main Plot', ndvi: 0.73, status: 'Healthy', stressCause: 'Excellent tillering & vigorous foliage', areaHectares: 1.0, center: [12.5225, 76.8960] },
        { id: 'z2', name: 'Intercropped Redgram Border', ndvi: 0.68, status: 'Healthy', stressCause: 'Symbiotic nitrogen fixation active', areaHectares: 0.4, center: [12.5210, 76.8945] }
      ],
      historicalTrend: [
        { date: 'Jun 30', ndvi: 0.25, moisture: 0.30 },
        { date: 'Jul 15', ndvi: 0.44, moisture: 0.52 },
        { date: 'Jul 30', ndvi: 0.58, moisture: 0.56 },
        { date: 'Aug 15', ndvi: 0.68, moisture: 0.52 },
        { date: 'Aug 22', ndvi: 0.70, moisture: 0.50 }
      ]
    },
    weatherData: {
      current: {
        tempC: 29,
        feelsLikeC: 31,
        humidityPercent: 72,
        windSpeedKmh: 15,
        rainfallPast24hMm: 2.0,
        uvIndex: 8,
        soilMoistureSurfacePercent: 28,
        condition: 'Breezy & Partly Cloudy',
        updatedAt: '25 mins ago (GKVK Agro-Met Bengaluru)'
      },
      forecast: [
        { date: '2026-08-24', dayName: 'Today', tempMaxC: 29, tempMinC: 20, rainfallMm: 3.0, rainfallProbability: 40, humidityPercent: 70, windSpeedKmh: 16, condition: 'Partly Cloudy' },
        { date: '2026-08-25', dayName: 'Tue', tempMaxC: 30, tempMinC: 21, rainfallMm: 1.0, rainfallProbability: 25, humidityPercent: 68, windSpeedKmh: 15, condition: 'Partly Cloudy' },
        { date: '2026-08-26', dayName: 'Wed', tempMaxC: 30, tempMinC: 20, rainfallMm: 6.0, rainfallProbability: 55, humidityPercent: 74, windSpeedKmh: 14, condition: 'Rainy' },
        { date: '2026-08-27', dayName: 'Thu', tempMaxC: 29, tempMinC: 20, rainfallMm: 10.0, rainfallProbability: 65, humidityPercent: 78, windSpeedKmh: 15, condition: 'Rainy' },
        { date: '2026-08-28', dayName: 'Fri', tempMaxC: 28, tempMinC: 19, rainfallMm: 8.0, rainfallProbability: 60, humidityPercent: 76, windSpeedKmh: 14, condition: 'Rainy' },
        { date: '2026-08-29', dayName: 'Sat', tempMaxC: 29, tempMinC: 20, rainfallMm: 2.0, rainfallProbability: 30, humidityPercent: 70, windSpeedKmh: 12, condition: 'Partly Cloudy' },
        { date: '2026-08-30', dayName: 'Sun', tempMaxC: 30, tempMinC: 21, rainfallMm: 0.0, rainfallProbability: 15, humidityPercent: 65, windSpeedKmh: 12, condition: 'Sunny' }
      ],
      alerts: []
    },
    advisories: [
      {
        id: 'adv-ka-1',
        category: 'regenerative',
        title: 'Maintain 8:2 Ragi + Redgram Intercropping Geometry',
        recommendation: 'Your redgram (pigeonpea) border and inter-rows are fixing ~35 kg atmospheric N/ha into the soil, reducing need for synthetic top-dressing.',
        urgency: 'low',
        scientificReason: 'Cereal-legume root rhizosphere interaction boosts soil phosphatase activity and solubilizes native phosphorus.',
        regenerativeTip: 'Apply 200 L Jeevamrutha per acre during the inter-cultivation weeding operation.',
        evidence: {
          soilFactor: 'pH 6.5 (Ideal root absorption zone), Organic Carbon 0.62%'
        },
        actions: [
          'Perform light inter-cultivation weeding using bullock/mini-tiller',
          'Earth up soil around redgram roots'
        ]
      }
    ]
  }
];

export const SAMPLE_DISEASE_CASES: Array<{
  id: string;
  crop: string;
  disease: string;
  imageUrl: string;
  confidence: number;
  severity: 'Mild' | 'Moderate' | 'Severe';
  symptoms: string[];
  organicTreatment: string[];
  chemicalTreatment: string[];
  prevention: string[];
}> = [
  {
    id: 'case-rice-blast',
    crop: 'Paddy / Rice (Oryza sativa)',
    disease: 'Rice Leaf Blast (Magnaporthe oryzae / Pyricularia oryzae)',
    imageUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
    confidence: 94,
    severity: 'Moderate',
    symptoms: [
      'Spindle-shaped elliptical lesions with greyish-white center and brown-reddish margins on leaf blades',
      'Lesions coalesce causing drying and withering of entire leaf blade (leaf blast)',
      'Dark brown lesions on collar region and node junctions'
    ],
    organicTreatment: [
      'Spray Fermented Butter Milk (Chaach 5L + 100L water/acre) with 2 kg wood ash slurry',
      'Apply Pseudomonas fluorescens (biocontrol agent) @ 5g/liter foliar spray',
      'Spray 5% Neem Seed Kernel Extract (NSKE) at early onset'
    ],
    chemicalTreatment: [
      'Only if disease exceeds 5% field threshold: Spray Tricyclazole 75% WP @ 0.6g/L or Isoprothiolane 40% EC @ 1.5ml/L',
      'Follow safety pre-harvest interval of at least 21 days'
    ],
    prevention: [
      'Avoid excessive application of synthetic nitrogenous fertilizers (split urea doses)',
      'Maintain field bund sanitation and remove alternate weed hosts (Leersia hexandra)',
      'Treat seeds with Trichoderma viride @ 4g/kg seed before sowing'
    ]
  },
  {
    id: 'case-tomato-early-blight',
    crop: 'Tomato (Solanum lycopersicum)',
    disease: 'Early Blight (Alternaria solani)',
    imageUrl: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=800&q=80',
    confidence: 91,
    severity: 'Severe',
    symptoms: [
      'Concentric dark brown to black rings forming a target-board pattern on older leaves',
      'Yellow chlorotic halos surrounding lesions leading to early defoliation',
      'Sunken brown lesions on stems and fruit calyx'
    ],
    organicTreatment: [
      'Spray Bacillus subtilis or Trichoderma harzianum @ 10g/L on both sides of foliage',
      'Apply copper hydroxide / Bordeaux mixture 1% as a protective organic barrier',
      'Drench root zone with Jeevamrutha to activate soil systemic acquired resistance (SAR)'
    ],
    chemicalTreatment: [
      'Severe outbreak: Spray Mancozeb 75% WP @ 2.5g/L or Azoxystrobin 23% SC @ 1ml/L with spreader',
      'Wear protective gloves and mask; do not spray near water bodies'
    ],
    prevention: [
      'Avoid overhead sprinkler irrigation that wets tomato leaves; prefer drip irrigation',
      'Stake tomato plants to keep bottom leaves at least 30 cm above soil surface',
      'Rotate solanaceous crops with non-host legumes or millets every 2 seasons'
    ]
  },
  {
    id: 'case-cotton-leaf-curl',
    crop: 'Cotton (Gossypium hirsutum)',
    disease: 'Cotton Leaf Curl Virus (CLCuV)',
    imageUrl: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80',
    confidence: 88,
    severity: 'Moderate',
    symptoms: [
      'Upward or downward cupping and curling of leaf margins',
      'Thickening and enation (leaf-like outgrowths) on veins on lower leaf surfaces',
      'Stunted plant growth and reduced boll formation'
    ],
    organicTreatment: [
      'Vector management (Whitefly control): Install 20 yellow sticky traps per acre',
      'Spray Neem oil (10,000 ppm) @ 3 ml/L or Agniastra botanical extract',
      'Introduce natural predators like Chrysoperla carnea (lacewings)'
    ],
    chemicalTreatment: [
      'Target whitefly vector: Spray Pyriproxyfen 10% EC @ 2ml/L or Diafenthiuron 50% WP @ 1g/L at ETL threshold (6-8 whiteflies/leaf)'
    ],
    prevention: [
      'Eradicate weed hosts like Kanghi (Abutilon indicum) and Peeli Buti along borders',
      'Plant barrier crops of Maize, Bajra, or Sorghum (4-5 rows) around cotton fields'
    ]
  },
  {
    id: 'case-potato-late-blight',
    crop: 'Potato (Solanum tuberosum)',
    disease: 'Late Blight (Phytophthora infestans)',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    confidence: 96,
    severity: 'Severe',
    symptoms: [
      'Water-soaked irregular pale to dark green lesions turning rapidly brown-black',
      'White fluffy mildew growth on underside of leaves under humid mornings',
      'Rapid canopy collapse and tuber rot in wet soil'
    ],
    organicTreatment: [
      'Prophylactic spray of Copper oxychloride (COC 50% WP) @ 3g/L before rain event',
      'Spray Garlic + Ginger + Chilli extract (Dashaparni) @ 5% as natural antimicrobial'
    ],
    chemicalTreatment: [
      'Curative action: Spray Cymoxanil 8% + Mancozeb 64% WP @ 2.5g/L or Dimethomorph 50% WP @ 1g/L'
    ],
    prevention: [
      'Plant certified disease-free seed tubers (e.g. Kufri Pukhraj / Kufri Jyoti)',
      'Ensure proper earthing up so tubers are buried deep away from rain-washed spores'
    ]
  }
];

export const REUSABLE_AI_MODELS: ReusableAIModel[] = [
  {
    id: 'model-crri-blast-01',
    name: 'Rice Blast & Sheath Blight Vision Classifier',
    version: 'v2.3.1 (ICAR-CRRI)',
    ownerStateOrg: 'ICAR - National Rice Research Institute, Cuttack (Odisha)',
    category: 'Disease Vision',
    supportedCrops: ['Paddy', 'Basmati', 'Deepwater Rice'],
    targetAgroZone: 'Eastern Coastal Plains & Gangetic Delta',
    accuracyMetric: '94.8% F1-Score on 42,000 field images',
    inputSchema: '{"image_base64": "string", "crop_stage": "enum", "humidity_percent": "number"}',
    outputSchema: '{"disease": "string", "confidence": "float", "severity": "enum", "treatment": "object"}',
    status: 'Active Production',
    apiEndpoint: '/api/v1/models/crri-rice-blast/predict',
    lastUpdated: '2026-08-10',
    totalInferences: 284500,
    license: 'Digital Public Good (DPG Open Source Standard)'
  },
  {
    id: 'model-mpkv-drought-02',
    name: 'Vertisol Soil Moisture & Drought Stress Predictor',
    version: 'v1.8.0 (MPKV)',
    ownerStateOrg: 'Mahatma Phule Krishi Vidyapeeth, Rahuri (Maharashtra)',
    category: 'Drought Risk',
    supportedCrops: ['Sugarcane', 'Cotton', 'Soybean', 'Onion'],
    targetAgroZone: 'Western Plateau, Vidarbha & Marathwada',
    accuracyMetric: '91.2% R2 against TDR Soil moisture probes',
    inputSchema: '{"soil_type": "string", "surface_temp_c": "float", "ndvi": "float", "rainfall_7d_mm": "float"}',
    outputSchema: '{"root_zone_moisture_percent": "float", "days_to_wilting_point": "int", "irrigation_liters_sqm": "float"}',
    status: 'Active Production',
    apiEndpoint: '/api/v1/models/mpkv-soil-moisture/predict',
    lastUpdated: '2026-07-28',
    totalInferences: 192300,
    license: 'Digital Public Good'
  },
  {
    id: 'model-pau-rust-03',
    name: 'Wheat Yellow/Stripe Rust Early Warning Telemetry',
    version: 'v3.1.0 (PAU)',
    ownerStateOrg: 'Punjab Agricultural University, Ludhiana (Punjab)',
    category: 'Disease Vision',
    supportedCrops: ['Wheat (HD-3086, PBW-824, DBW-187)'],
    targetAgroZone: 'Trans-Gangetic & Indo-Gangetic Plains',
    accuracyMetric: '96.3% Early Detection Precision',
    inputSchema: '{"temp_min_c": "float", "dew_duration_hours": "float", "leaf_image": "optional_string"}',
    outputSchema: '{"rust_spore_germination_risk": "enum[LOW,MED,HIGH]", "recommended_window": "string"}',
    status: 'Active Production',
    apiEndpoint: '/api/v1/models/pau-wheat-rust/predict',
    lastUpdated: '2026-08-05',
    totalInferences: 412000,
    license: 'Open Government Data (OGD India)'
  },
  {
    id: 'model-tnau-soil-04',
    name: 'Red Soil Micronutrient Deficit & Bio-Amelioration AI',
    version: 'v2.0.4 (TNAU)',
    ownerStateOrg: 'Tamil Nadu Agricultural University, Coimbatore (Tamil Nadu)',
    category: 'Soil Predictor',
    supportedCrops: ['Millets', 'Pulses', 'Groundnut', 'Cotton'],
    targetAgroZone: 'Southern Plateau & Coastal Tamil Nadu',
    accuracyMetric: '89.7% correlation with ICP-OES lab tests',
    inputSchema: '{"ph": "float", "organic_c_pct": "float", "npk": "array", "crop": "string"}',
    outputSchema: '{"soil_health_score": "int", "biofertilizer_dosage": "object", "carbon_sequestration_kg": "float"}',
    status: 'Validated',
    apiEndpoint: '/api/v1/models/tnau-soil-health/predict',
    lastUpdated: '2026-07-19',
    totalInferences: 147800,
    license: 'Digital Public Good'
  }
];

export const FEDERATED_STATES_DATA: StateDataExchangeRecord[] = [
  {
    stateName: 'Odisha',
    stateCode: 'OD',
    totalFarmsRegistered: 142850,
    sharedDatasetsCount: 18,
    activeAIModels: 4,
    averageSoilHealthScore: 71,
    currentMajorCrops: ['Paddy', 'Blackgram', 'Mustard', 'Groundnut'],
    climateRiskIndex: 'Moderate',
    apiHealthStatus: 'Online',
    lastFederationSync: '3 mins ago (Kalia / Krushak Portal)',
    connectedDataCategories: ['Soil Health Cards', 'Sentinel-2 NDVI', 'Coastal Weather Radar', 'Mandi Prices']
  },
  {
    stateName: 'Maharashtra',
    stateCode: 'MH',
    totalFarmsRegistered: 289400,
    sharedDatasetsCount: 32,
    activeAIModels: 7,
    averageSoilHealthScore: 68,
    currentMajorCrops: ['Soybean', 'Cotton', 'Sugarcane', 'Onion', 'Pigeonpea'],
    climateRiskIndex: 'High',
    apiHealthStatus: 'Online',
    lastFederationSync: '5 mins ago (MahaAgri Cloud)',
    connectedDataCategories: ['Vertisol Moisture', 'Drought Index', 'Cotton Pest Surveillance', 'Micro-irrigation DB']
  },
  {
    stateName: 'Punjab',
    stateCode: 'PB',
    totalFarmsRegistered: 198200,
    sharedDatasetsCount: 24,
    activeAIModels: 5,
    averageSoilHealthScore: 64,
    currentMajorCrops: ['Paddy', 'Wheat', 'Maize', 'Mustard'],
    climateRiskIndex: 'Moderate',
    apiHealthStatus: 'Online',
    lastFederationSync: '1 min ago (PAU AgriNet)',
    connectedDataCategories: ['Groundwater Depletion', 'Crop Residue Management', 'Yellow Rust Surveillance']
  },
  {
    stateName: 'Karnataka',
    stateCode: 'KA',
    totalFarmsRegistered: 175600,
    sharedDatasetsCount: 21,
    activeAIModels: 6,
    averageSoilHealthScore: 79,
    currentMajorCrops: ['Ragi', 'Maize', 'Sugarcane', 'Coffee', 'Turmeric'],
    climateRiskIndex: 'Low',
    apiHealthStatus: 'Online',
    lastFederationSync: '8 mins ago (Fruit Portal KA)',
    connectedDataCategories: ['Red Soil Micronutrients', 'Rainfed Tank Telemetry', 'Natural Farming Registry']
  },
  {
    stateName: 'Uttar Pradesh',
    stateCode: 'UP',
    totalFarmsRegistered: 342100,
    sharedDatasetsCount: 28,
    activeAIModels: 6,
    averageSoilHealthScore: 69,
    currentMajorCrops: ['Wheat', 'Paddy', 'Sugarcane', 'Potato', 'Mustard'],
    climateRiskIndex: 'Moderate',
    apiHealthStatus: 'Online',
    lastFederationSync: '6 mins ago (UP Krishi Darpan)',
    connectedDataCategories: ['Gangetic Basin Hydrology', 'Sugarcane Varietal DB', 'Fertilizer Tracking System']
  },
  {
    stateName: 'Tamil Nadu',
    stateCode: 'TN',
    totalFarmsRegistered: 154800,
    sharedDatasetsCount: 19,
    activeAIModels: 5,
    averageSoilHealthScore: 76,
    currentMajorCrops: ['Paddy', 'Banana', 'Groundnut', 'Millets', 'Coconut'],
    climateRiskIndex: 'Low',
    apiHealthStatus: 'Online',
    lastFederationSync: '4 mins ago (Uzhavan Cloud)',
    connectedDataCategories: ['Delta Irrigation Waterflow', 'TNAU Pest Surveillance', 'Drip Subsidies']
  }
];

export const REGENERATIVE_CROP_CATALOGUE: CropRecommendation[] = [
  {
    cropName: 'Finger Millet / Ragi',
    scientificName: 'Eleusine coracana',
    variety: 'GPU-28 / VL-352',
    suitabilityScore: 95,
    season: 'Kharif',
    durationDays: 105,
    estimatedYieldQuintalPerAcre: 14,
    waterRequirement: 'Low',
    soilCompatibility: 'Tolerates acidic (pH 5.5) to neutral red, alluvial & laterite soils',
    marketDemandPrice: '₹4,290 / Quintal (Govt MSP 2026-27)',
    nitrogenFixing: false,
    regenerativeRole: 'Ultra-low water footprint (350mm), deep fibrous root system binds topsoil against water erosion, high calcium and dietary fiber.',
    intercroppingPairs: ['Pigeonpea / Arhar (4:2 ratio)', 'Cowpea', 'Field Bean'],
    whyRecommended: [
      'Consumes 65% less irrigation water compared to Paddy',
      'Thrives in soils with low available nitrogen and moderate organic carbon',
      'High market demand under National Millet Mission (Shree Anna)',
      'Excellent climate resilience against intermittent dry spells'
    ],
    risksAndMitigation: 'Susceptible to finger blast in prolonged cloudy drizzle; treat seed with Trichoderma viride.'
  },
  {
    cropName: 'Green Gram / Moong',
    scientificName: 'Vigna radiata',
    variety: 'IPM 02-3 / Samrat',
    suitabilityScore: 92,
    season: 'Zaid',
    durationDays: 65,
    estimatedYieldQuintalPerAcre: 6.5,
    waterRequirement: 'Low',
    soilCompatibility: 'Well-drained loamy, alluvial and light black soils (pH 6.5-7.5)',
    marketDemandPrice: '₹8,682 / Quintal (Govt MSP)',
    nitrogenFixing: true,
    regenerativeRole: 'Fixes 35-45 kg biological atmospheric nitrogen per acre; leaf fall adds 1.2 tons of biomass organic matter.',
    intercroppingPairs: ['Maize + Moong (1:2)', 'Sorghum + Moong', 'Sugarcane intercrop'],
    whyRecommended: [
      'Short 60-65 day window fits perfectly between Paddy harvest and Rabi Wheat/Mustard',
      'Fixes atmospheric nitrogen, saving up to 1 bag of urea for the subsequent cereal crop',
      'High protein cash crop with guaranteed market liquidation'
    ],
    risksAndMitigation: 'Yellow Mosaic Virus (YMV) risk transmitted by whiteflies; select YMV-resistant cultivars (IPM 02-3).'
  },
  {
    cropName: 'Chickpea / Desi Chana',
    scientificName: 'Cicer arietinum',
    variety: 'JG-14 / Pusa-372',
    suitabilityScore: 89,
    season: 'Rabi',
    durationDays: 110,
    estimatedYieldQuintalPerAcre: 9.5,
    waterRequirement: 'Low',
    soilCompatibility: 'Medium to heavy black soils, alluvial loam (pH 6.0-7.8)',
    marketDemandPrice: '₹5,440 / Quintal (Govt MSP)',
    nitrogenFixing: true,
    regenerativeRole: 'Rhizobium symbiosis supplies nitrogen; root exudates solubilize insoluble soil phosphorus compounds.',
    intercroppingPairs: ['Mustard + Chickpea (1:4)', 'Wheat + Chickpea (1:3)', 'Linseed'],
    whyRecommended: [
      'Requires only 1-2 life-saving irrigations during flowering and pod development',
      'Restores depleted soil fertility after intensive kharif cereals',
      'High MSP procurement support and low chemical fertilizer input cost'
    ],
    risksAndMitigation: 'Wilt (Fusarium oxysporum) in waterlogged soils; ensure raised bed sowing and seed inoculation.'
  },
  {
    cropName: 'Groundnut / Peanut',
    scientificName: 'Arachis hypogaea',
    variety: 'Kadiri-6 / TAG-24',
    suitabilityScore: 87,
    season: 'Kharif',
    durationDays: 115,
    estimatedYieldQuintalPerAcre: 11,
    waterRequirement: 'Medium',
    soilCompatibility: 'Well-drained sandy loam, red loam, light alluvial (pH 6.0-7.5)',
    marketDemandPrice: '₹6,780 / Quintal (Govt MSP)',
    nitrogenFixing: true,
    regenerativeRole: 'Dense canopy provides total soil cover against monsoon splash erosion; adds rich organic nitrogen nodules.',
    intercroppingPairs: ['Sunflower + Groundnut', 'Pigeonpea + Groundnut (1:5)', 'Castor border'],
    whyRecommended: [
      'High oilseed market value with robust private and government procurement',
      'Improves soil physical structure and porosity for the next crop cycle',
      'Groundnut haulms serve as high-protein livestock fodder'
    ],
    risksAndMitigation: 'Tikka leaf spot during humid weather; spray 5% Neem extract or biocontrol Pseudomonas.'
  },
  {
    cropName: 'Sesame / Til',
    scientificName: 'Sesamum indicum',
    variety: 'Prachi / Swetha',
    suitabilityScore: 84,
    season: 'Zaid',
    durationDays: 85,
    estimatedYieldQuintalPerAcre: 4.2,
    waterRequirement: 'Low',
    soilCompatibility: 'Light sandy loam to medium alluvial (pH 5.8-7.5)',
    marketDemandPrice: '₹9,267 / Quintal (Highest oilseed value)',
    nitrogenFixing: false,
    regenerativeRole: 'Drought-hardy taproot penetrates deep soil strata without depleting shallow water table; excellent pollinator bee attractor.',
    intercroppingPairs: ['Green gram', 'Black gram', 'Cluster bean'],
    whyRecommended: [
      'Extremely high market realization (₹9,000+/qtl)',
      'Lowest water requirement among all summer cash crops',
      'Ideal for fallow land utilization post-paddy harvest'
    ],
    risksAndMitigation: 'Phyllody mycoplasma disease; manage leafhopper vectors using yellow sticky traps.'
  }
];
