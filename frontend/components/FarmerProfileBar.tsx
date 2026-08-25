'use client';

import React from 'react';
import {
  MapPin,
  Sparkles,
  Layers,
  Activity,
  Droplets,
  Calendar,
  RefreshCw,
  SlidersHorizontal,
  Compass,
} from 'lucide-react';
import { REGIONAL_PRESETS, RegionalPreset } from '@/lib/data/mockAgriData';
import { LanguageCode } from '@/lib/types/agriculture';
import { translations } from '@/lib/translations/agriTranslations';
import { useFarmerAuth } from '@/hooks/useFarmerAuth';

interface FarmerProfileBarProps {
  selectedPreset: RegionalPreset;
  onSelectPreset: (preset: RegionalPreset) => void;
  onRunAIDiagnostics: () => void;
  isLoadingAI: boolean;
  currentLanguage: LanguageCode;
  isOnline?: boolean;
  cachedTime?: string | null;
}

export const FarmerProfileBar: React.FC<FarmerProfileBarProps> = ({
  selectedPreset,
  onSelectPreset,
  onRunAIDiagnostics,
  isLoadingAI,
  currentLanguage,
  isOnline = true,
  cachedTime,
}) => {
  const t = translations[currentLanguage] || translations.en;
  const { farmer, openAuthModal } = useFarmerAuth();

  return (
    <div id="farmer-profile-bar" className="bg-white border-b border-emerald-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Left: Region Switcher & Farmer Details */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <label htmlFor="region-selector" className="text-emerald-800 hidden sm:inline">
                {t.selectStateDistrict}:
              </label>
              <select
                id="region-selector"
                value={selectedPreset.id}
                onChange={(e) => {
                  const p = REGIONAL_PRESETS.find((item) => item.id === e.target.value);
                  if (p) onSelectPreset(p);
                }}
                className="bg-transparent font-bold text-emerald-950 focus:outline-none cursor-pointer pr-1"
              >
                {REGIONAL_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Metrics Badges */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
              {farmer ? (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-bold shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Kisan Profile:</span>
                  <span className="text-emerald-800">{farmer.full_name} ({farmer.farm_size_acres} Acres, {farmer.primary_crop})</span>
                </div>
              ) : (
                <button
                  onClick={() => openAuthModal('login')}
                  className="bg-amber-50 hover:bg-amber-100 border border-amber-300/80 text-amber-900 px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold transition-colors"
                >
                  <span className="text-amber-600 font-bold">👤 Sign In to Sync Farm</span>
                </button>
              )}

              <div className="bg-stone-50 border border-stone-200 text-stone-700 px-2.5 py-1 rounded-lg flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-stone-400 font-medium">Crop:</span>
                <span className="font-semibold text-stone-900">{farmer?.primary_crop || selectedPreset.primaryCrop}</span>
              </div>

              <div className="bg-stone-50 border border-stone-200 text-stone-700 px-2.5 py-1 rounded-lg flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-semibold text-stone-900">{selectedPreset.season} 2026</span>
              </div>

              <div
                className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 font-semibold ${
                  selectedPreset.satelliteData.stressStatus === 'Healthy'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : selectedPreset.satelliteData.stressStatus === 'Moderate Stress'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-red-50 text-red-800 border-red-200'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>NDVI: {selectedPreset.satelliteData.ndvi}</span>
                <span className="text-[10px] uppercase font-bold opacity-80">
                  ({selectedPreset.satelliteData.stressStatus})
                </span>
              </div>
            </div>
          </div>

          {/* Right: AI Refresh & Re-run Button */}
          <div className="flex items-center gap-2">
            <button
              id="run-ai-diagnostics-btn"
              onClick={onRunAIDiagnostics}
              disabled={isLoadingAI}
              className={`flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                isLoadingAI
                  ? 'bg-emerald-200 text-emerald-800 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white shadow-emerald-700/20 active:scale-95'
              }`}
            >
              {isLoadingAI ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-emerald-800" />
                  <span>{t.generatingAdvisory}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>Re-run Multi-Sensor AI Advisory</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
