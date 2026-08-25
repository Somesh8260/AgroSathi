'use client';

import React, { useState } from 'react';
import {
  Layers,
  Sprout,
  Sparkles,
  Droplets,
  DollarSign,
  Calendar,
  CheckCircle2,
  Leaf,
  Filter,
  RefreshCw,
  Info,
  HelpCircle,
  TrendingUp,
  Cpu,
  BarChart3,
  Sliders,
  ChevronRight
} from 'lucide-react';
import { REGENERATIVE_CROP_CATALOGUE, RegionalPreset } from '@/lib/data/mockAgriData';
import { CropRecommendation, LanguageCode } from '@/lib/types/agriculture';
import { translations } from '@/lib/translations/agriTranslations';
import { fetchCropPrediction, fetchYieldPrediction } from '@/lib/api/aiService';
import { useFarmerAuth } from '@/hooks/useFarmerAuth';

interface CropSuitabilityViewProps {
  preset: RegionalPreset;
  currentLanguage: LanguageCode;
  onSpeak?: (text: string) => void;
}

export const CropSuitabilityView: React.FC<CropSuitabilityViewProps> = ({
  preset,
  currentLanguage,
  onSpeak,
}) => {
  const t = translations[currentLanguage] || translations.en;
  const { logPrediction } = useFarmerAuth();

  // ML Simulation Inputs initialized from regional preset
  const [nitrogen, setNitrogen] = useState<number>(preset.soilData?.nitrogenKgPerHa || 90);
  const [phosphorus, setPhosphorus] = useState<number>(preset.soilData?.phosphorusKgPerHa || 42);
  const [potassium, setPotassium] = useState<number>(preset.soilData?.potassiumKgPerHa || 43);
  const [ph, setPh] = useState<number>(preset.soilData?.ph || 6.5);
  const [rainfall, setRainfall] = useState<number>(preset.weatherData?.forecast?.[0]?.rainfallMm ? preset.weatherData.forecast[0].rainfallMm * 20 : 202);
  const [temperature, setTemperature] = useState<number>(preset.weatherData?.current?.tempC || 27.5);
  const [humidity, setHumidity] = useState<number>(preset.weatherData?.current?.humidityPercent || 80);

  // Predictions State
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [mlResult, setMlResult] = useState<any>(null);
  const [yieldResult, setYieldResult] = useState<any>(null);
  const [isYieldPredicting, setIsYieldPredicting] = useState<boolean>(false);

  // Filters
  const [selectedSeason, setSelectedSeason] = useState<string>('All');
  const [waterFilter, setWaterFilter] = useState<string>('All');
  const [nitrogenOnly, setNitrogenOnly] = useState<boolean>(false);

  // Run Real ML Prediction
  const handleRunMLPrediction = async () => {
    setIsPredicting(true);
    try {
      const res = await fetchCropPrediction({
        nitrogen,
        phosphorus,
        potassium,
        temperature,
        humidity,
        ph,
        rainfall,
        state: preset.state,
        season: preset.season,
      });

      if (res.success && res.data) {
        setMlResult(res.data);

        // Save to MongoDB Prediction History
        logPrediction({
          predictionType: 'crop_recommendation',
          title: `Crop Suitability Recommendation: ${res.data.recommended_crop}`,
          summary: `AI recommended ${res.data.recommended_crop} with ${res.data.confidence}% confidence for ${preset.district}, ${preset.state}. Top alternatives: ${res.data.top_alternatives?.map((a: any) => a.crop).join(', ')}.`,
          inputParameters: { N: nitrogen, P: phosphorus, K: potassium, pH: ph, rainfall, temperature, humidity },
          resultData: res.data,
          confidenceScore: res.data.confidence,
        });

        // Also trigger yield estimate for the top crop
        const topCrop = res.data.recommended_crop || 'Rice';
        handleEstimateYield(topCrop);
      }
    } catch (err) {
      console.error('ML Prediction error:', err);
    } finally {
      setIsPredicting(false);
    }
  };

  // Run Yield Estimate
  const handleEstimateYield = async (cropName: string) => {
    setIsYieldPredicting(true);
    try {
      const res = await fetchYieldPrediction({
        crop: cropName,
        state: preset.state,
        season: preset.season,
        soil_type: preset.soilType,
        area_ha: 2.0,
        annual_rainfall_mm: rainfall * 6,
        mean_temperature_c: temperature,
        fertilizer_n_kg_ha: nitrogen,
        fertilizer_p_kg_ha: phosphorus,
        fertilizer_k_kg_ha: potassium,
        irrigation_percent: 80,
      });
      if (res.success && res.data) {
        setYieldResult(res.data);
      }
    } catch (err) {
      console.error('Yield prediction error:', err);
    } finally {
      setIsYieldPredicting(false);
    }
  };

  const filteredCrops = REGENERATIVE_CROP_CATALOGUE.filter((crop) => {
    if (selectedSeason !== 'All' && crop.season.toLowerCase() !== selectedSeason.toLowerCase()) return false;
    if (waterFilter !== 'All' && crop.waterRequirement.toLowerCase() !== waterFilter.toLowerCase()) return false;
    if (nitrogenOnly && !crop.nitrogenFixing) return false;
    return true;
  });

  return (
    <div id="crop-suitability-tab" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-stone-900 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-emerald-800/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                Random Forest ML Model Active
              </span>
              <span className="text-xs text-stone-300">
                {preset.district}, {preset.state}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              AI Crop Suitability & Precision Yield Engine
            </h2>
            <p className="text-sm text-emerald-100/80 mt-1 max-w-2xl">
              Trained on 22 major Indian crops across diverse agro-climatic zones with real-time multi-variable soil & weather telemetry.
            </p>
          </div>
          <button
            onClick={handleRunMLPrediction}
            disabled={isPredicting}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {isPredicting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Running Inference...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-stone-950" />
                Run AI Crop Prediction
              </>
            )}
          </button>
        </div>
      </div>

      {/* ML Interactive Parameter Tuning Panel */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-stone-900 text-sm sm:text-base">
              Interactive Soil & Microclimate Parameter Tuning
            </h3>
          </div>
          <span className="text-xs text-stone-500 font-medium">
            Tweak sliders to test alternative weather & soil conditions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {/* Nitrogen Slider */}
          <div className="space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-200/60">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Nitrogen (N)</span>
              <span className="text-emerald-700 font-bold">{nitrogen} kg/ha</span>
            </div>
            <input
              type="range"
              min="0"
              max="160"
              value={nitrogen}
              onChange={(e) => setNitrogen(Number(e.target.value))}
              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>0 (Depleted)</span>
              <span>160 (High)</span>
            </div>
          </div>

          {/* Phosphorus Slider */}
          <div className="space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-200/60">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Phosphorus (P)</span>
              <span className="text-emerald-700 font-bold">{phosphorus} kg/ha</span>
            </div>
            <input
              type="range"
              min="5"
              max="140"
              value={phosphorus}
              onChange={(e) => setPhosphorus(Number(e.target.value))}
              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>5 kg/ha</span>
              <span>140 kg/ha</span>
            </div>
          </div>

          {/* Potassium Slider */}
          <div className="space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-200/60">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Potassium (K)</span>
              <span className="text-emerald-700 font-bold">{potassium} kg/ha</span>
            </div>
            <input
              type="range"
              min="5"
              max="200"
              value={potassium}
              onChange={(e) => setPotassium(Number(e.target.value))}
              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>5 kg/ha</span>
              <span>200 kg/ha</span>
            </div>
          </div>

          {/* pH Slider */}
          <div className="space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-200/60">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Soil pH</span>
              <span className="text-emerald-700 font-bold">{ph.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="4.5"
              max="9.0"
              step="0.1"
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>4.5 (Acidic)</span>
              <span>9.0 (Alkaline)</span>
            </div>
          </div>

          {/* Rainfall Slider */}
          <div className="space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-200/60">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Seasonal Rainfall</span>
              <span className="text-emerald-700 font-bold">{rainfall} mm</span>
            </div>
            <input
              type="range"
              min="20"
              max="350"
              value={rainfall}
              onChange={(e) => setRainfall(Number(e.target.value))}
              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>20 mm (Arid)</span>
              <span>350 mm (Monsoon)</span>
            </div>
          </div>

          {/* Temperature */}
          <div className="space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-200/60">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Mean Temperature</span>
              <span className="text-emerald-700 font-bold">{temperature}°C</span>
            </div>
            <input
              type="range"
              min="15"
              max="42"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>15°C (Winter)</span>
              <span>42°C (Summer)</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-200/60">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Relative Humidity</span>
              <span className="text-emerald-700 font-bold">{humidity}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={humidity}
              onChange={(e) => setHumidity(Number(e.target.value))}
              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>20% (Dry)</span>
              <span>100% (Humid)</span>
            </div>
          </div>

          {/* Preset Reset Button */}
          <div className="flex flex-col justify-end">
            <button
              onClick={() => {
                setNitrogen(preset.soilData?.nitrogenKgPerHa || 90);
                setPhosphorus(preset.soilData?.phosphorusKgPerHa || 42);
                setPotassium(preset.soilData?.potassiumKgPerHa || 43);
                setPh(preset.soilData?.ph || 6.5);
                setTemperature(preset.weatherData?.current?.tempC || 26.5);
                setHumidity(preset.weatherData?.current?.humidityPercent || 80);
                setRainfall(preset.weatherData?.current?.rainfallPast24hMm || 210);
              }}
              className="w-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset to Farm Telemetry
            </button>
          </div>
        </div>
      </div>

      {/* Real-time ML Prediction Output Card */}
      {mlResult && (
        <div className="bg-gradient-to-br from-emerald-50 via-teal-50/60 to-white rounded-2xl border-2 border-emerald-500/40 p-5 sm:p-6 shadow-md space-y-5 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-200/60 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/30">
                <Sprout className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  Primary Recommendation
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-stone-900 flex items-center gap-2">
                  🌾 {mlResult.recommended_crop}
                  <span className="text-xs font-normal text-stone-500 italic">({mlResult.scientific_name})</span>
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] text-stone-500 block uppercase font-bold">Suitability Score</span>
                <span className="text-2xl font-black text-emerald-700">{mlResult.confidence}%</span>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center font-bold text-xs text-emerald-800 bg-white">
                {mlResult.confidence}%
              </div>
            </div>
          </div>

          {/* Rationale & Characteristics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white/80 p-3 rounded-xl border border-emerald-100 space-y-1">
              <span className="text-stone-500 font-semibold block">Crop Category & Season</span>
              <span className="font-bold text-stone-800">{mlResult.crop_category} &bull; {mlResult.growing_season}</span>
            </div>
            <div className="bg-white/80 p-3 rounded-xl border border-emerald-100 space-y-1">
              <span className="text-stone-500 font-semibold block">Water Requirement</span>
              <span className="font-bold text-teal-800">{mlResult.water_requirement}</span>
            </div>
            <div className="bg-white/80 p-3 rounded-xl border border-emerald-100 space-y-1">
              <span className="text-stone-500 font-semibold block">Commercial Viability</span>
              <span className="font-bold text-emerald-800">{mlResult.economic_potential}</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-emerald-100 text-xs text-stone-700 leading-relaxed">
            <strong className="text-emerald-900 block mb-1">Agronomic Suitability Analysis:</strong>
            {mlResult.agronomic_rationale}
          </div>

          {/* Yield Regression Section */}
          {yieldResult && (
            <div className="bg-emerald-950 text-white p-4 sm:p-5 rounded-xl border border-emerald-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-sm text-emerald-300">
                    Estimated Farm Productivity (RandomForestRegressor)
                  </span>
                </div>
                <span className="text-xs text-emerald-200/70 font-mono">
                  {yieldResult.state} &bull; {yieldResult.season}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="bg-emerald-900/60 p-2.5 rounded-lg border border-emerald-700/50">
                  <span className="text-[10px] text-emerald-300 block uppercase">Expected Yield</span>
                  <span className="text-lg font-black text-emerald-200">
                    {yieldResult.predicted_yield_tons_per_ha} <span className="text-xs font-normal">t/ha</span>
                  </span>
                </div>
                <div className="bg-emerald-900/60 p-2.5 rounded-lg border border-emerald-700/50">
                  <span className="text-[10px] text-emerald-300 block uppercase">Est. Total Production</span>
                  <span className="text-lg font-black text-white">
                    {yieldResult.total_estimated_production_tons} <span className="text-xs font-normal">tons</span>
                  </span>
                </div>
                <div className="bg-emerald-900/60 p-2.5 rounded-lg border border-emerald-700/50">
                  <span className="text-[10px] text-emerald-300 block uppercase">Confidence Range</span>
                  <span className="text-xs font-bold text-teal-300">
                    {yieldResult.confidence_interval_low} - {yieldResult.confidence_interval_high} t/ha
                  </span>
                </div>
                <div className="bg-emerald-900/60 p-2.5 rounded-lg border border-emerald-700/50">
                  <span className="text-[10px] text-emerald-300 block uppercase">District Benchmark</span>
                  <span className="text-sm font-bold text-stone-200">
                    {yieldResult.benchmarks?.district_historical_average} t/ha
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Alternatives */}
          {mlResult.top_alternatives && mlResult.top_alternatives.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-stone-800 uppercase tracking-wide">
                Alternative Crop Options with Confidence Metrics:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {mlResult.top_alternatives.map((alt: any, idx: number) => (
                  <div
                    key={idx}
                    className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-stone-900">🌱 {alt.crop}</span>
                      <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {alt.confidence}%
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 leading-tight">{alt.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filter and Catalogue Grid */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-stone-900 text-sm sm:text-base">
              Regenerative & Climate-Resilient Crop Catalogue
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="bg-stone-50 border border-stone-200 text-stone-700 rounded-lg px-2.5 py-1 font-medium"
            >
              <option value="All">All Seasons</option>
              <option value="Kharif">Kharif</option>
              <option value="Rabi">Rabi</option>
              <option value="Zaid">Zaid</option>
            </select>
            <select
              value={waterFilter}
              onChange={(e) => setWaterFilter(e.target.value)}
              className="bg-stone-50 border border-stone-200 text-stone-700 rounded-lg px-2.5 py-1 font-medium"
            >
              <option value="All">All Water Levels</option>
              <option value="Low">Low Water</option>
              <option value="Medium">Medium Water</option>
              <option value="High">High Water</option>
            </select>
            <button
              onClick={() => setNitrogenOnly(!nitrogenOnly)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                nitrogenOnly
                  ? 'bg-emerald-600 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              🌱 Nitrogen-Fixing Only
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCrops.map((crop) => (
            <div
              key={crop.cropName}
              className="bg-stone-50/70 hover:bg-white rounded-xl border border-stone-200 p-4 transition-all hover:shadow-md space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-stone-900 text-base">{crop.cropName}</h4>
                  <span className="text-xs text-stone-500 italic">{crop.scientificName}</span>
                </div>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                  {crop.suitabilityScore}% Match
                </span>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed">
                {crop.regenerativeRole || crop.soilCompatibility}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs border-t border-stone-200/60 pt-2.5">
                <div>
                  <span className="text-[10px] text-stone-400 block">Season</span>
                  <span className="font-semibold text-stone-800">{crop.season}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block">Water Need</span>
                  <span className="font-semibold text-teal-700">{crop.waterRequirement}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block">Duration</span>
                  <span className="font-semibold text-stone-800">{crop.durationDays} days</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block">Yield Potential</span>
                  <span className="font-semibold text-emerald-700">{crop.estimatedYieldQuintalPerAcre} q/acre</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CropSuitabilityView;
