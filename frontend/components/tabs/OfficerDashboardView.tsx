'use client';

import React, { useState } from 'react';
import {
  Building2,
  Users,
  Send,
  AlertTriangle,
  TrendingDown,
  CheckCircle2,
  Sprout,
  Droplets,
  Radio,
  Clock,
  ShieldCheck,
  Megaphone,
  Layers,
} from 'lucide-react';
import { RegionalPreset } from '@/lib/data/mockAgriData';
import { LanguageCode } from '@/lib/types/agriculture';

interface OfficerDashboardViewProps {
  preset: RegionalPreset;
  currentLanguage: LanguageCode;
}

export const OfficerDashboardView: React.FC<OfficerDashboardViewProps> = ({
  preset,
}) => {
  const [broadcastMessage, setBroadcastMessage] = useState<string>(
    `[IMD Alert - Cuttack District]: Heavy rainfall (35-50mm) forecasted for 25-26 August. Postpone urea broadcasting and open bund drainage outlets.`
  );
  const [targetBlock, setTargetBlock] = useState<string>('All Blocks (Cuttack District)');
  const [isBroadcasting, setIsBroadcasting] = useState<boolean>(false);
  const [broadcastSent, setBroadcastSent] = useState<boolean>(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBroadcasting(true);
    setTimeout(() => {
      setIsBroadcasting(false);
      setBroadcastSent(true);
      setTimeout(() => setBroadcastSent(false), 4000);
    }, 1200);
  };

  return (
    <div id="officer-dashboard-tab" className="space-y-6">
      {/* Top Banner: District Command Center */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 text-xs font-bold px-2.5 py-0.5 rounded-full">
              <Building2 className="w-3.5 h-3.5 text-emerald-700" />
              District Agriculture Office (DAO)
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Krishi Vigyan Kendra (KVK) Command Console
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-stone-900 mt-1">
            {preset.district} District Agri-Surveillance & Advisory Broadcast
          </h2>
          <p className="text-xs text-stone-500">
            Monitoring 142,850 registered smallholders across 14 administrative blocks
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-xl font-bold flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            Live Telemetry Sync
          </span>
        </div>
      </div>

      {/* District KPI Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase text-stone-400 block flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-emerald-600" /> Active Farmers
          </span>
          <div className="text-2xl font-black text-stone-900">142,850</div>
          <span className="text-[11px] text-emerald-700 font-semibold block">
            91% Covered via Digital Advisory
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase text-stone-400 block flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> High-Risk Outbreak Area
          </span>
          <div className="text-2xl font-black text-amber-900">1,480 Ha</div>
          <span className="text-[11px] text-amber-700 font-semibold block">
            Rice Blast Alert in Lowland Blocks
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase text-stone-400 block flex items-center gap-1">
            <Sprout className="w-3.5 h-3.5 text-teal-600" /> Soil Health Cards Issued
          </span>
          <div className="text-2xl font-black text-stone-900">128,400</div>
          <span className="text-[11px] text-stone-500 font-semibold block">
            Avg District Health: 68 / 100
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase text-stone-400 block flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-blue-600" /> Water Index (NDWI)
          </span>
          <div className="text-2xl font-black text-stone-900">0.35 Optimal</div>
          <span className="text-[11px] text-blue-700 font-semibold block">
            Monsoon Runoff Managed
          </span>
        </div>
      </div>

      {/* Targeted Advisory Broadcast Simulator */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-emerald-700" />
          <div>
            <h3 className="text-base font-bold text-stone-900">
              Automated Farmer Advisory Broadcast (SMS / WhatsApp / IVR Voice)
            </h3>
            <p className="text-xs text-stone-500">
              Push verified emergency advisories directly to registered farmer feature-phones
            </p>
          </div>
        </div>

        {broadcastSent ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-4 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>
              Broadcast successfully queued for dispatch to 42,300 farmers in {targetBlock} across SMS & Voice IVR.
            </span>
          </div>
        ) : (
          <form onSubmit={handleBroadcast} className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Target Cluster / Block:</label>
                <select
                  value={targetBlock}
                  onChange={(e) => setTargetBlock(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-semibold text-stone-900"
                >
                  <option value="All Blocks (Cuttack District)">All Blocks (Cuttack District - 142k Farmers)</option>
                  <option value="Banki Block (Low-Lying Flood Zone)">Banki Block (Low-Lying Flood Zone - 18k Farmers)</option>
                  <option value="Athagarh Block (Upland Rainfed)">Athagarh Block (Upland Rainfed - 22k Farmers)</option>
                  <option value="Salepur Block (Intensive Paddy)">Salepur Block (Intensive Paddy - 31k Farmers)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Broadcast Channel:</label>
                <select className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-semibold text-stone-900">
                  <option value="Multi-Channel">Multi-Channel: SMS + WhatsApp + Regional Voice IVR Call</option>
                  <option value="SMS Only">Kisan SMS Portal Only</option>
                  <option value="Voice Call">Automated Local Dialect Voice Call</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Advisory Message Content:</label>
              <textarea
                rows={3}
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-stone-900 font-medium leading-relaxed focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={isBroadcasting}
                className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>{isBroadcasting ? 'Dispatching Multi-Channel Blast...' : 'Send Broadcast to Farmers'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
