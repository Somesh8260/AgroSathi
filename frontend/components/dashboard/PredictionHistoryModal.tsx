'use client';

import React, { useState } from 'react';
import {
  X,
  History,
  Sprout,
  Bug,
  Droplets,
  Layers,
  Activity,
  Calendar,
  Sparkles,
  Search,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Filter,
} from 'lucide-react';
import { useFarmerAuth } from '@/hooks/useFarmerAuth';

const CATEGORY_ICONS: Record<string, any> = {
  crop_recommendation: Sprout,
  disease_detection: Bug,
  soil_health: Layers,
  irrigation: Droplets,
  yield_prediction: Activity,
  crop_stress: ShieldCheck,
};

const CATEGORY_COLORS: Record<string, string> = {
  crop_recommendation: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30',
  disease_detection: 'text-rose-400 bg-rose-950/60 border-rose-500/30',
  soil_health: 'text-amber-400 bg-amber-950/60 border-amber-500/30',
  irrigation: 'text-blue-400 bg-blue-950/60 border-blue-500/30',
  yield_prediction: 'text-purple-400 bg-purple-950/60 border-purple-500/30',
  crop_stress: 'text-teal-400 bg-teal-950/60 border-teal-500/30',
};

export const PredictionHistoryModal: React.FC = () => {
  const { isHistoryModalOpen, closeHistoryModal, predictionHistory, farmer } = useFarmerAuth();
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState<string>('');

  if (!isHistoryModalOpen) return null;

  const filteredItems = predictionHistory.filter((item) => {
    const matchesType = selectedType === 'all' || item.predictionType === selectedType;
    const matchesSearch =
      !searchFilter ||
      item.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-gradient-to-b from-slate-900 via-slate-900/98 to-slate-950 border border-emerald-500/30 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-emerald-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <History className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-wide">AI Prediction &amp; Diagnostic History</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                  MongoDB Log
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {farmer?.full_name ? `Farmer: ${farmer.full_name} (${farmer.district})` : 'Archived diagnostic runs'}
              </p>
            </div>
          </div>

          <button
            onClick={closeHistoryModal}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="px-6 py-3 bg-slate-900/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {[
              { id: 'all', label: 'All Runs' },
              { id: 'crop_recommendation', label: 'Crop ML' },
              { id: 'disease_detection', label: 'Disease Scans' },
              { id: 'soil_health', label: 'Soil Health' },
              { id: 'irrigation', label: 'Irrigation' },
              { id: 'yield_prediction', label: 'Yield ML' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedType(cat.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  selectedType === cat.id
                    ? 'bg-emerald-500 text-slate-950 shadow'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search history..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="pl-8 pr-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-white text-xs placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* History List */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <History className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-300">No Prediction Logs Found</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Run a Crop Recommendation, Disease Vision Scan, or Soil Analysis from the dashboard tabs to automatically save results here in your MongoDB history.
              </p>
            </div>
          ) : (
            filteredItems.map((item) => {
              const IconComp = CATEGORY_ICONS[item.predictionType] || Sparkles;
              const colorClass =
                CATEGORY_COLORS[item.predictionType] || 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30';
              const dateStr = new Date(item.createdAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={item._id}
                  className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/70 hover:border-emerald-500/40 transition-all space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className={`p-2 rounded-lg border ${colorClass} shrink-0 mt-0.5`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                          <span className="capitalize font-mono text-emerald-400">
                            {item.predictionType.replace(/_/g, ' ')}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {dateStr}
                          </span>
                        </div>
                      </div>
                    </div>

                    {item.confidenceScore !== undefined && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                        {item.confidenceScore}% Confidence
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                    {item.summary}
                  </p>

                  {/* Input Parameter Badges */}
                  {item.inputParameters && Object.keys(item.inputParameters).length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span className="text-slate-400 font-semibold">Inputs:</span>
                      {Object.entries(item.inputParameters)
                        .slice(0, 6)
                        .map(([k, v]) => (
                          <span
                            key={k}
                            className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono"
                          >
                            {k}: {String(v)}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
