'use client';

import React, { useState, useEffect } from 'react';
import {
  Layers,
  FlaskConical,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Droplets,
  RefreshCw,
  Sliders,
  ShieldCheck,
  Leaf,
  Info,
  Award
} from 'lucide-react';
import { RegionalPreset } from '@/lib/data/mockAgriData';
import { LanguageCode } from '@/lib/types/agriculture';
import { translations } from '@/lib/translations/agriTranslations';
import { fetchSoilAnalysis } from '@/lib/api/aiService';

interface SoilHealthMatrixViewProps {
  preset: RegionalPreset;
  currentLanguage: LanguageCode;
  onSpeak?: (text: string) => void;
}

export const SoilHealthMatrixView: React.FC<SoilHealthMatrixViewProps> = ({
  preset,
  currentLanguage,
  onSpeak,
}) => {
  const t = translations[currentLanguage] || translations.en;

  const [nitrogen, setNitrogen] = useState<number>(preset.soilData?.nitrogenKgPerHa || 210);
  const [phosphorus, setPhosphorus] = useState<number>(preset.soilData?.phosphorusKgPerHa || 14);
  const [potassium, setPotassium] = useState<number>(preset.soilData?.potassiumKgPerHa || 195);
  const [organicCarbon, setOrganicCarbon] = useState<number>(preset.soilData?.organicCarbonPercent || 0.48);
  const [ph, setPh] = useState<number>(preset.soilData?.ph || 6.2);
  const [ec, setEc] = useState<number>(preset.soilData?.electricalConductivity || 0.85);

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [soilResult, setSoilResult] = useState<any>(null);

  // Run Real Soil Analysis
  const runSoilAssessment = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetchSoilAnalysis({
        nitrogen_kg_ha: nitrogen,
        phosphorus_kg_ha: phosphorus,
        potassium_kg_ha: potassium,
        organic_carbon_percent: organicCarbon,
        ph,
        electrical_conductivity_ds_m: ec,
        moisture_percent: preset.soilData?.moisturePercent || 35,
        soil_type: preset.soilType,
      });

      if (res.success && res.data) {
        setSoilResult(res.data);
      }
    } catch (err) {
      console.error('Soil assessment error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    runSoilAssessment();
  }, [preset]);

  return (
    <div id="soil-health-tab" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-emerald-950 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-amber-800/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                ICAR Soil Health Card Standard
              </span>
              <span className="text-xs text-stone-300">
                {preset.district}, {preset.state} ({preset.soilType})
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Soil Health Matrix & Macro-Nutrient Diagnostics
            </h2>
            <p className="text-sm text-amber-100/80 mt-1 max-w-2xl">
              Quantitative soil fertility scoring, macro-nutrient balancing, and customized organic carbon building recipes.
            </p>
          </div>
          <button
            onClick={runSoilAssessment}
            disabled={isAnalyzing}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Evaluating Soil...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-stone-950" />
                Recalculate Health Score
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Score & Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Score Card */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-3">
          <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">
            Composite Soil Health Score
          </span>
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-stone-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={`${
                  (soilResult?.soil_health_score || 68) >= 75
                    ? 'text-emerald-500'
                    : (soilResult?.soil_health_score || 68) >= 50
                    ? 'text-amber-500'
                    : 'text-rose-500'
                } transition-all duration-1000 ease-out`}
                strokeDasharray={`${soilResult?.soil_health_score || 68}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-stone-900">
                {soilResult?.soil_health_score || 68}
              </span>
              <span className="text-[10px] text-stone-400 font-bold">/ 100</span>
            </div>
          </div>
          <div>
            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">
              {soilResult?.health_status || 'Good (Balanced Productivity)'}
            </span>
          </div>
        </div>

        {/* Macro Nutrients Status */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="font-bold text-stone-900 text-sm sm:text-base flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-emerald-600" />
              Primary Macro-Nutrient Indices (N-P-K)
            </h3>
            <span className="text-xs text-stone-500">ICAR Critical Thresholds</span>
          </div>

          <div className="space-y-3">
            {/* Nitrogen Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-stone-700">Available Nitrogen (N)</span>
                <span className="text-emerald-700 font-bold">{nitrogen} kg/ha (Target: 280-560)</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full ${nitrogen < 280 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.min(100, (nitrogen / 560) * 100)}%` }}
                />
              </div>
            </div>

            {/* Phosphorus Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-stone-700">Available Phosphorus (P₂O₅)</span>
                <span className="text-emerald-700 font-bold">{phosphorus} kg/ha (Target: 23-56)</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full ${phosphorus < 23 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.min(100, (phosphorus / 56) * 100)}%` }}
                />
              </div>
            </div>

            {/* Potassium Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-stone-700">Available Potassium (K₂O)</span>
                <span className="text-emerald-700 font-bold">{potassium} kg/ha (Target: 140-280)</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500"
                  style={{ width: `${Math.min(100, (potassium / 280) * 100)}%` }}
                />
              </div>
            </div>

            {/* Organic Carbon Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-stone-700">Soil Organic Carbon (SOC)</span>
                <span className="text-teal-700 font-bold">{organicCarbon}% (Target: &gt; 0.75%)</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-600"
                  style={{ width: `${Math.min(100, (organicCarbon / 1.0) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Soil Building Recipes */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
          <Leaf className="w-4 h-4 text-emerald-600" />
          <h3 className="font-bold text-stone-900 text-sm sm:text-base">
            Natural Organic Soil-Building &amp; Biological Inoculation Recipes
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(soilResult?.organic_soil_building_recipe || [
            'Jeevamrutha Application: Mix 10kg cow dung + 10L cow urine + 2kg jaggery + 2kg pulse flour in 200L water. Apply 200L/acre via irrigation.',
            'Ghana Jeevamrutha: 100kg composted with cow urine, broadcast before sowing.',
            'Green Manuring: Incorporate Dhaincha (Sesbania) at 45 days.',
          ]).map((recipe: string, idx: number) => {
            const [title, desc] = recipe.split(': ');
            return (
              <div key={idx} className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 space-y-1.5">
                <h4 className="font-bold text-xs text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {title}
                </h4>
                <p className="text-xs text-emerald-950/80 leading-relaxed">{desc || title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SoilHealthMatrixView;
