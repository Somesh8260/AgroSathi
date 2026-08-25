'use client';

import React, { useState, useEffect } from 'react';
import {
  CloudRain,
  Sun,
  Droplets,
  Wind,
  Compass,
  Calendar,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  TrendingDown,
  Gauge,
  Thermometer,
  Zap
} from 'lucide-react';
import { RegionalPreset } from '@/lib/data/mockAgriData';
import { LanguageCode } from '@/lib/types/agriculture';
import { translations } from '@/lib/translations/agriTranslations';
import { fetchIrrigationRecommendation } from '@/lib/api/aiService';

interface WeatherClimateViewProps {
  preset: RegionalPreset;
  currentLanguage: LanguageCode;
  onSpeak?: (text: string) => void;
}

export const WeatherClimateView: React.FC<WeatherClimateViewProps> = ({
  preset,
  currentLanguage,
  onSpeak,
}) => {
  const t = translations[currentLanguage] || translations.en;

  const [liveWeather, setLiveWeather] = useState<any>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(false);

  const [irrigationResult, setIrrigationResult] = useState<any>(null);
  const [isCalculatingIrrigation, setIsCalculatingIrrigation] = useState<boolean>(false);

  // Fetch live Open-Meteo weather
  const loadWeather = async () => {
    setIsLoadingWeather(true);
    try {
      const res = await fetch(`/api/weather/live?lat=${preset.lat}&lng=${preset.lng}`);
      const json = await res.json();
      if (json.success && json.data) {
        setLiveWeather(json.data);
      }
    } catch (err) {
      console.error('Weather load error:', err);
    } finally {
      setIsLoadingWeather(false);
    }
  };

  // Run Irrigation Engine
  const runIrrigationDecision = async () => {
    setIsCalculatingIrrigation(true);
    try {
      const currentTemp = liveWeather?.current?.temperature || preset.weatherData?.current?.tempC || 30.0;
      const currentHum = liveWeather?.current?.relativeHumidity || preset.weatherData?.current?.humidityPercent || 75.0;
      const rainForecast = liveWeather?.daily?.precipitationSum?.[1] || 0.0;

      const res = await fetchIrrigationRecommendation({
        soil_moisture_percent: preset.soilData?.moisturePercent || 32,
        crop: preset.primaryCrop,
        crop_stage: 'Vegetative',
        soil_type: preset.soilType,
        temperature_c: currentTemp,
        humidity_percent: currentHum,
        rainfall_forecast_24h_mm: rainForecast,
        rainfall_forecast_48h_mm: liveWeather?.daily?.precipitationSum?.[2] || 0.0,
      });

      if (res.success && res.data) {
        setIrrigationResult(res.data);
      }
    } catch (err) {
      console.error('Irrigation engine error:', err);
    } finally {
      setIsCalculatingIrrigation(false);
    }
  };

  useEffect(() => {
    loadWeather();
    runIrrigationDecision();
  }, [preset]);

  const currentWeather = liveWeather?.current || {
    temperature: preset.weatherData?.current?.tempC || 28.5,
    relativeHumidity: preset.weatherData?.current?.humidityPercent || 78,
    apparentTemperature: 32.0,
    precipitation: 0.0,
    windSpeed: preset.weatherData?.current?.windSpeedKmh || 11.2,
    uvIndex: 7.5,
  };

  const weatherDesc = liveWeather?.weatherDescription || preset.weatherData?.current?.condition || 'Monsoon Trough Active';

  return (
    <div id="weather-climate-tab" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-teal-950 to-stone-950 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-blue-800/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 bg-blue-500/20 text-blue-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-blue-500/30">
                <CloudRain className="w-3.5 h-3.5 text-blue-400" />
                Live Open-Meteo High-Resolution Telemetry
              </span>
              <span className="text-xs text-stone-300">
                {preset.district}, {preset.state} ({preset.lat.toFixed(2)}°N, {preset.lng.toFixed(2)}°E)
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Weather &amp; Evapotranspiration ({weatherDesc})
            </h2>
            <p className="text-sm text-blue-100/80 mt-1 max-w-2xl">
              Live temperature, relative humidity, wind velocity, and FAO-56 Penman-Monteith ET₀ evapotranspiration rates.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                loadWeather();
                runIrrigationDecision();
              }}
              disabled={isLoadingWeather}
              className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50 text-xs sm:text-sm"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingWeather ? 'animate-spin' : ''}`} />
              Refresh Live Feed
            </button>
          </div>
        </div>
      </div>

      {/* Main Weather Telemetry Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Temperature */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Air Temperature</span>
            <Thermometer className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-stone-900">
            {currentWeather.temperature}°C
          </div>
          <span className="text-[10px] text-stone-500 block">
            Feels like {currentWeather.apparentTemperature}°C
          </span>
        </div>

        {/* Humidity */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Relative Humidity</span>
            <Droplets className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-blue-700">
            {currentWeather.relativeHumidity}%
          </div>
          <span className="text-[10px] text-stone-500 block">Dew point favorable</span>
        </div>

        {/* Wind Speed */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Wind Velocity</span>
            <Wind className="w-4 h-4 text-teal-500" />
          </div>
          <div className="text-2xl font-black text-stone-900">
            {currentWeather.windSpeed} <span className="text-xs font-normal">km/h</span>
          </div>
          <span className="text-[10px] text-stone-500 block">Gentle breeze</span>
        </div>

        {/* UV Index */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">UV Index</span>
            <Sun className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600">
            {currentWeather.uvIndex}
          </div>
          <span className="text-[10px] text-stone-500 block">Moderate Solar Flux</span>
        </div>
      </div>

      {/* Automated Irrigation Decision Engine Card */}
      {irrigationResult && (
        <div className="bg-gradient-to-br from-blue-50 via-teal-50/50 to-white rounded-2xl border-2 border-blue-300 p-5 sm:p-6 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-200 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800">
                  Automated Irrigation Recommendation
                </span>
                <h3 className="text-lg font-bold text-stone-900">
                  {irrigationResult.decision}
                </h3>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-400 block uppercase font-bold">Crop Evapotranspiration (ETc)</span>
              <span className="text-lg font-bold text-blue-800">{irrigationResult.crop_evapotranspiration_etc_mm_day} mm/day</span>
            </div>
          </div>

          <p className="text-xs text-stone-700 leading-relaxed font-medium bg-white/80 p-3 rounded-xl border border-blue-100">
            <strong>Decision Rationale:</strong> {irrigationResult.reason}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div className="bg-white p-2.5 rounded-xl border border-stone-200">
              <span className="text-[10px] text-stone-400 block">Water Volume</span>
              <span className="font-bold text-blue-700 text-sm">{irrigationResult.recommended_water_volume_mm} mm</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-stone-200">
              <span className="text-[10px] text-stone-400 block">Drip Duration</span>
              <span className="font-bold text-stone-900 text-sm">{irrigationResult.recommended_duration_minutes} mins</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-stone-200">
              <span className="text-[10px] text-stone-400 block">Reference ET₀</span>
              <span className="font-bold text-stone-900 text-sm">{irrigationResult.et0_evapotranspiration_mm_day} mm/day</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-stone-200">
              <span className="text-[10px] text-stone-400 block">Soil Depletion</span>
              <span className="font-bold text-amber-700 text-sm">{irrigationResult.soil_water_depletion_percent}%</span>
            </div>
          </div>
        </div>
      )}

      {/* 7-Day Forecast Cards */}
      {liveWeather?.daily?.time && (
        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-stone-900 text-sm sm:text-base flex items-center gap-2 border-b border-stone-100 pb-3">
            <Calendar className="w-4 h-4 text-blue-600" />
            7-Day Precipitation &amp; Evapotranspiration Outlook
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {liveWeather.daily.time.map((day: string, idx: number) => {
              const maxT = liveWeather.daily.temperatureMax[idx];
              const minT = liveWeather.daily.temperatureMin[idx];
              const rain = liveWeather.daily.precipitationSum[idx];
              const prob = liveWeather.daily.precipitationProbabilityMax[idx];

              return (
                <div
                  key={day}
                  className={`p-3 rounded-xl border text-center space-y-1.5 ${
                    rain > 10
                      ? 'bg-blue-50/80 border-blue-200 font-medium'
                      : 'bg-stone-50/60 border-stone-200'
                  }`}
                >
                  <span className="text-xs font-bold text-stone-700 block">
                    {new Date(day).toLocaleDateString('en-IN', { weekday: 'short', month: 'numeric', day: 'numeric' })}
                  </span>
                  <div className="text-xs text-stone-900 font-bold">
                    {maxT}° / <span className="text-stone-400 font-normal">{minT}°</span>
                  </div>
                  <div className="text-[11px] text-blue-700 font-semibold">
                    💧 {rain} mm
                  </div>
                  <div className="text-[10px] text-stone-500">
                    {prob}% rain prob
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherClimateView;
