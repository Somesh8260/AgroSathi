'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  Droplets,
  Sprout,
  Bug,
  Leaf,
  Sparkles,
  Volume2,
  CheckCircle2,
  HelpCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Info,
  Calendar,
  CloudRain,
  Activity,
  Layers,
  WifiOff,
  Database,
  HardDriveDownload,
} from 'lucide-react';
import { AgroAdvisoryItem, LanguageCode, SoilHealthData, SatelliteIndexData, WeatherForecastData } from '@/lib/types/agriculture';
import { RegionalPreset } from '@/lib/data/mockAgriData';
import { translations } from '@/lib/translations/agriTranslations';

interface FarmerAdvisoryViewProps {
  preset: RegionalPreset;
  advisories: AgroAdvisoryItem[];
  overviewText?: string;
  onSpeak: (text: string) => void;
  currentLanguage: LanguageCode;
  onOpenDiseaseScanner: () => void;
  onOpenCropSuitability: () => void;
  isOnline?: boolean;
  isCachedData?: boolean;
  cachedTimestamp?: string | null;
}

export const FarmerAdvisoryView: React.FC<FarmerAdvisoryViewProps> = ({
  preset,
  advisories,
  overviewText,
  onSpeak,
  currentLanguage,
  onOpenDiseaseScanner,
  onOpenCropSuitability,
  isOnline = true,
  isCachedData = false,
  cachedTimestamp,
}) => {
  const t = translations[currentLanguage] || translations.en;
  const [expandedWhy, setExpandedWhy] = useState<string | null>(null);

  const toggleWhy = (id: string) => {
    setExpandedWhy(expandedWhy === id ? null : id);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'irrigation':
        return <Droplets className="w-5 h-5 text-blue-600" />;
      case 'fertilizer':
      case 'soil_care':
        return <Sprout className="w-5 h-5 text-emerald-600" />;
      case 'pest_disease':
        return <Bug className="w-5 h-5 text-rose-600" />;
      case 'regenerative':
        return <Leaf className="w-5 h-5 text-teal-600" />;
      case 'weather_risk':
        return <CloudRain className="w-5 h-5 text-amber-600" />;
      default:
        return <Activity className="w-5 h-5 text-indigo-600" />;
    }
  };

  const getCategoryBadgeClass = (category: string, urgency: string) => {
    if (urgency === 'high') {
      return 'bg-red-100 text-red-800 border-red-200';
    }
    switch (category) {
      case 'irrigation':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'fertilizer':
      case 'soil_care':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'pest_disease':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'regenerative':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  return (
    <div id="farmer-advisory-tab" className="space-y-6">
      {/* Offline Mode / Cached Advisory Notice Banner */}
      {(!isOnline || isCachedData) && (
        <div
          id="offline-advisory-banner"
          className="bg-gradient-to-r from-amber-500/15 via-amber-500/10 to-amber-500/5 border border-amber-300 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white"
        >
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0">
              <WifiOff className="w-5 h-5 text-amber-700 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-md">
                  {t.offlineMode}
                </span>
                <span className="text-xs font-bold text-amber-950">
                  {t.cachedDataNotice}
                </span>
              </div>
              <p className="text-xs text-amber-900 mt-1 leading-relaxed">
                {t.offlineSyncAlert}
              </p>
            </div>
          </div>

          {cachedTimestamp && (
            <div className="flex items-center gap-1.5 text-xs text-amber-950 bg-amber-100/90 border border-amber-300/80 px-3 py-1.5 rounded-xl shrink-0 font-medium self-end sm:self-center">
              <Database className="w-3.5 h-3.5 text-amber-700" />
              <span>Synced: {cachedTimestamp}</span>
            </div>
          )}
        </div>
      )}

      {/* Top 3 Quick Glance Cards: Satellite Status, Soil Health Score, Weather Alert */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Satellite Field Status */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm hover:shadow transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <Activity className="w-4 h-4 text-emerald-700" />
              </div>
              <span className="text-xs font-semibold text-stone-600 uppercase tracking-wider">
                {t.satelliteNdvi}
              </span>
            </div>
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                preset.satelliteData.stressStatus === 'Healthy'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {preset.satelliteData.stressStatus}
            </span>
          </div>

          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-extrabold text-stone-900">
              {preset.satelliteData.ndvi}
            </span>
            <span className="text-xs text-stone-500 font-medium">NDVI Index</span>
          </div>

          <div className="mt-3 bg-stone-50 rounded-lg p-2 text-xs text-stone-600 flex items-center justify-between border border-stone-100">
            <span>Soil Moisture: {preset.soilData.moisturePercent}%</span>
            <span>Canopy: {preset.satelliteData.canopyTemperatureC}°C</span>
          </div>
          <p className="text-[11px] text-stone-400 mt-2 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {preset.satelliteData.capturedDate}
          </p>
        </div>

        {/* Card 2: Soil Health Card Score */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm hover:shadow transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center">
                <Sprout className="w-4 h-4 text-amber-700" />
              </div>
              <span className="text-xs font-semibold text-stone-600 uppercase tracking-wider">
                {t.soilHealthScore}
              </span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
              {preset.soilData.rating}
            </span>
          </div>

          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-extrabold text-stone-900">
              {preset.soilData.healthScore}
            </span>
            <span className="text-xs text-stone-500 font-medium">/ 100 Score</span>
          </div>

          <div className="mt-3 bg-stone-50 rounded-lg p-2 text-xs text-stone-600 flex items-center justify-between border border-stone-100">
            <span>pH: {preset.soilData.ph}</span>
            <span>Org Carbon: {preset.soilData.organicCarbonPercent}%</span>
          </div>
          <p className="text-[11px] text-stone-400 mt-2 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            Report: {preset.soilData.labReportId || 'SHC-Verified'}
          </p>
        </div>

        {/* Card 3: Weather Intelligence & Precipitation */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm hover:shadow transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                <CloudRain className="w-4 h-4 text-blue-700" />
              </div>
              <span className="text-xs font-semibold text-stone-600 uppercase tracking-wider">
                {t.weatherRisk}
              </span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900">
              {preset.weatherData.current.condition}
            </span>
          </div>

          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-extrabold text-stone-900">
              {preset.weatherData.current.tempC}°C
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Humidity {preset.weatherData.current.humidityPercent}%
            </span>
          </div>

          <div className="mt-3 bg-stone-50 rounded-lg p-2 text-xs text-stone-600 flex items-center justify-between border border-stone-100">
            <span>Rain (24h): {preset.weatherData.current.rainfallPast24hMm} mm</span>
            <span>Wind: {preset.weatherData.current.windSpeedKmh} km/h</span>
          </div>
          <p className="text-[11px] text-stone-400 mt-2 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {preset.weatherData.current.updatedAt}
          </p>
        </div>
      </div>

      {/* Critical Weather / Operational Warning Banner (if exists) */}
      {preset.weatherData.alerts.length > 0 && (
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-l-4 border-amber-500 rounded-r-2xl p-4 shadow-sm bg-white">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-bounce" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-amber-950">
                {preset.weatherData.alerts[0].title}
              </h3>
              <p className="text-xs text-amber-900 leading-relaxed">
                {preset.weatherData.alerts[0].description}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-amber-950 bg-amber-100/90 px-2.5 py-1 rounded-lg">
                <span>Action Required:</span>
                <span className="font-normal">{preset.weatherData.alerts[0].actionRequired}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Overview Banner */}
      {overviewText && (
        <div className="bg-emerald-900 text-emerald-50 rounded-2xl p-4 sm:p-5 shadow-md flex items-start justify-between gap-4 border border-emerald-700">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-800 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">
                  Multi-Sensor Agro-Intelligence Summary
                </h3>
                <span className="text-[10px] bg-emerald-700 text-emerald-200 px-2 py-0.5 rounded-full font-mono">
                  Gemini Grounded AI
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-100 mt-1 leading-relaxed">
                {overviewText}
              </p>
            </div>
          </div>
          <button
            onClick={() => onSpeak(overviewText)}
            className="p-2.5 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 text-emerald-200 hover:text-white transition-colors shrink-0"
            title="Read summary aloud"
          >
            <Volume2 className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      )}

      {/* Section Header: Multi-Sensor Advisory Feed */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
            <span>Actionable Farm Advisories</span>
            <span className="text-xs font-normal text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
              {advisories.length} tailored recommendations
            </span>
          </h2>
          <p className="text-xs text-stone-500">
            Cross-referenced across Satellite NDVI, Soil Health Card NPK, and IMD 5-day Weather Forecast
          </p>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="flex items-center gap-2">
          <button
            id="quick-scan-leaf-btn"
            onClick={onOpenDiseaseScanner}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-stone-50 text-emerald-800 border border-emerald-300 px-3 py-1.5 rounded-xl shadow-sm transition-all"
          >
            <Bug className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.diagnoseCrop}</span>
          </button>
          <button
            id="quick-crop-rec-btn"
            onClick={onOpenCropSuitability}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-stone-50 text-teal-800 border border-teal-300 px-3 py-1.5 rounded-xl shadow-sm transition-all"
          >
            <Layers className="w-3.5 h-3.5 text-teal-600" />
            <span>{t.exploreCrops}</span>
          </button>
        </div>
      </div>

      {/* Advisory Cards List */}
      <div className="space-y-4">
        {advisories.map((advisory) => {
          const isExpanded = expandedWhy === advisory.id;
          return (
            <div
              key={advisory.id}
              id={`advisory-card-${advisory.id}`}
              className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-sm hover:border-emerald-300 transition-all space-y-3"
            >
              {/* Card Header: Category Icon, Urgency Pill, Title, Audio Button */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-center shrink-0">
                    {getCategoryIcon(advisory.category)}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-md border ${getCategoryBadgeClass(
                          advisory.category,
                          advisory.urgency
                        )}`}
                      >
                        {advisory.category.replace('_', ' ')} • {advisory.urgency} urgency
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-stone-900 mt-1">
                      {advisory.title}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => onSpeak(`${advisory.title}. ${advisory.recommendation}`)}
                  className="p-2 rounded-xl bg-stone-100 hover:bg-emerald-50 text-stone-600 hover:text-emerald-700 transition-colors shrink-0"
                  title="Listen in your selected language"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Main Recommendation Text */}
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-normal bg-stone-50/70 p-3 rounded-xl border border-stone-100">
                {advisory.recommendation}
              </p>

              {/* Action Checklist */}
              {advisory.actions && advisory.actions.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                    Recommended Action Steps:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {advisory.actions.map((act, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs text-stone-800 bg-white border border-stone-200 rounded-lg p-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Regenerative Agriculture Special Tip (if present) */}
              {advisory.regenerativeTip && (
                <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 rounded-xl p-3 flex items-start gap-2.5">
                  <Leaf className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-teal-950 block">
                      {t.regenerativeTip} (Low-Cost / Bio-Alternative):
                    </span>
                    <span className="text-teal-900 leading-relaxed">
                      {advisory.regenerativeTip}
                    </span>
                  </div>
                </div>
              )}

              {/* Explainable AI Drawer Toggle ("Why this recommendation?") */}
              <div className="border-t border-stone-100 pt-2.5">
                <button
                  onClick={() => toggleWhy(advisory.id)}
                  className="flex items-center justify-between w-full text-xs font-semibold text-stone-600 hover:text-emerald-800 transition-colors py-1"
                >
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{t.whyThisAdvice}</span>
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-stone-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-2.5 bg-stone-50 rounded-xl p-3.5 border border-stone-200 space-y-2.5 text-xs animate-in fade-in duration-200">
                    <p className="text-stone-700 leading-relaxed font-medium">
                      <strong className="text-stone-900 font-bold">Agronomic Logic: </strong>
                      {advisory.scientificReason}
                    </p>

                    {advisory.evidence && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                        {advisory.evidence.satelliteSignal && (
                          <div className="bg-white p-2 rounded-lg border border-stone-200">
                            <span className="text-[10px] font-bold text-emerald-700 block uppercase">
                              🛰️ Satellite Telemetry
                            </span>
                            <span className="text-stone-700 text-[11px]">
                              {advisory.evidence.satelliteSignal}
                            </span>
                          </div>
                        )}
                        {advisory.evidence.soilFactor && (
                          <div className="bg-white p-2 rounded-lg border border-stone-200">
                            <span className="text-[10px] font-bold text-amber-700 block uppercase">
                              🪨 Soil Health Lab Factor
                            </span>
                            <span className="text-stone-700 text-[11px]">
                              {advisory.evidence.soilFactor}
                            </span>
                          </div>
                        )}
                        {advisory.evidence.weatherFactor && (
                          <div className="bg-white p-2 rounded-lg border border-stone-200">
                            <span className="text-[10px] font-bold text-blue-700 block uppercase">
                              🌦️ IMD Weather Factor
                            </span>
                            <span className="text-stone-700 text-[11px]">
                              {advisory.evidence.weatherFactor}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Advisory Disclaimer */}
      <div className="bg-stone-50 rounded-xl p-3 border border-stone-200 text-[11px] text-stone-500 leading-relaxed flex items-start gap-2">
        <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
        <span>
          <strong>Rule 2 & 18 Notice:</strong> AI advisories are advisory decision-support insights synthesized from remote sensing, soil records, and meteorological models. They do not replace ground verification by your local Krishi Vigyan Kendra (KVK) or Agriculture Extension Officer.
        </span>
      </div>
    </div>
  );
};
