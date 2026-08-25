'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Satellite,
  Activity,
  Layers,
  Sparkles,
  Droplets,
  Calendar,
  RefreshCw,
  Cpu,
  ShieldCheck,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { RegionalPreset } from '@/lib/data/mockAgriData';
import { LanguageCode } from '@/lib/types/agriculture';
import { translations } from '@/lib/translations/agriTranslations';
import { fetchCropStress } from '@/lib/api/aiService';

// Dynamically import Leaflet Map to avoid SSR window errors
const DynamicFarmMap = dynamic(() => import('@/components/maps/FarmBoundaryMap'), {
  ssr: false,
  loading: () => (
    <div className="h-[440px] w-full bg-stone-900/10 rounded-2xl flex items-center justify-center border border-stone-200 animate-pulse">
      <div className="flex flex-col items-center gap-2 text-stone-500">
        <Satellite className="w-8 h-8 text-emerald-600 animate-spin" />
        <span className="text-sm font-medium">Loading Satellite GIS Telemetry...</span>
      </div>
    </div>
  ),
});

interface SatelliteMonitoringViewProps {
  preset: RegionalPreset;
  currentLanguage: LanguageCode;
  onSpeak?: (text: string) => void;
}

export const SatelliteMonitoringView: React.FC<SatelliteMonitoringViewProps> = ({
  preset,
  currentLanguage,
  onSpeak,
}) => {
  const t = translations[currentLanguage] || translations.en;

  const [isStressAnalyzing, setIsStressAnalyzing] = useState<boolean>(false);
  const [stressResult, setStressResult] = useState<any>(null);

  // Trigger real remote sensing stress analysis
  const runStressAnalysis = async () => {
    setIsStressAnalyzing(true);
    try {
      const res = await fetchCropStress({
        ndvi: preset.satelliteData?.ndvi || 0.74,
        ndwi: preset.satelliteData?.ndwi || 0.28,
        surface_temperature_c: preset.weatherData?.current?.tempC || 28.5,
        soil_moisture_percent: preset.soilData?.moisturePercent || 38,
        crop: preset.primaryCrop,
      });

      if (res.success && res.data) {
        setStressResult(res.data);
      }
    } catch (err) {
      console.error('Stress analysis error:', err);
    } finally {
      setIsStressAnalyzing(false);
    }
  };

  return (
    <div id="satellite-monitoring-tab" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-stone-950 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-emerald-800/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                <Satellite className="w-3.5 h-3.5 text-emerald-400" />
                Copernicus Sentinel-2 Live Telemetry
              </span>
              <span className="text-xs text-stone-300">
                Plot #{preset.id.toUpperCase()} &bull; 10m Spatial Resolution
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Satellite Vegetation Health &amp; Crop Stress Telemetry
            </h2>
            <p className="text-sm text-emerald-100/80 mt-1 max-w-2xl">
              Multi-spectral monitoring integrating NDVI chlorophyll absorption, NDWI canopy moisture, and thermal stress indices.
            </p>
          </div>
          <button
            onClick={runStressAnalysis}
            disabled={isStressAnalyzing}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {isStressAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Processing Bands...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-stone-950" />
                Analyze Crop Stress
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Leaflet Map Canvas */}
      <div className="space-y-2">
        <DynamicFarmMap preset={preset} />
      </div>

      {/* Multi-spectral Telemetry Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* NDVI */}
        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
            NDVI (Chlorophyll Vigor)
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-emerald-600">
              {preset.satelliteData?.ndvi || 0.74}
            </span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              High Vigor
            </span>
          </div>
          <span className="text-[10px] text-stone-400 block">Band 8 (NIR) / Band 4 (Red)</span>
        </div>

        {/* NDWI */}
        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
            NDWI (Canopy Moisture)
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-teal-600">
              {preset.satelliteData?.ndwi || 0.28}
            </span>
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
              Hydrated
            </span>
          </div>
          <span className="text-[10px] text-stone-400 block">Band 8 (NIR) / Band 11 (SWIR)</span>
        </div>

        {/* EVI */}
        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
            EVI (Enhanced Vegetation)
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-emerald-700">
              {preset.satelliteData?.evi || 0.65}
            </span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              Optimal
            </span>
          </div>
          <span className="text-[10px] text-stone-400 block">Atmospherically corrected</span>
        </div>

        {/* Cloud Cover */}
        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm space-y-1">
          <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
            Cloud Cover Scene
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-stone-700">
              {preset.satelliteData?.cloudCoverPercent || 4}%
            </span>
            <span className="text-xs font-semibold text-stone-600 bg-stone-100 px-2 py-0.5 rounded-md">
              Clear Pixel
            </span>
          </div>
          <span className="text-[10px] text-stone-400 block">Pass: 2026-08-23 10:45 IST</span>
        </div>
      </div>

      {/* Stress Prediction Response Card */}
      {stressResult && (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-2xl border border-emerald-200 p-5 shadow-sm space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-emerald-200/60 pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-stone-900 text-sm sm:text-base">
                Multi-Spectral Stress Diagnostic Result
              </h3>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full">
              {stressResult.stress_status}
            </span>
          </div>

          <p className="text-xs text-stone-700 leading-relaxed font-medium">
            {stressResult.telemetry_summary}
          </p>

          <div className="space-y-1.5">
            <span className="text-xs font-bold text-stone-800 uppercase tracking-wide">
              Recommended Agronomic Field Actions:
            </span>
            <ul className="space-y-1 text-xs text-stone-700">
              {(stressResult.recommended_field_actions || []).map((act: string, idx: number) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default SatelliteMonitoringView;
