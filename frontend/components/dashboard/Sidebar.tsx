'use client';

import React from 'react';
import {
  LayoutDashboard,
  Sprout,
  Activity,
  Bug,
  Droplets,
  Layers,
  CloudRain,
  Bot,
  Globe,
  Building2,
  ChevronDown,
  Sparkles,
  MapPin,
  HelpCircle,
  FileText,
  Bell
} from 'lucide-react';
import { UserRole } from '@/lib/types/agriculture';
import { RegionalPreset } from '@/lib/data/mockAgriData';

export type DashboardTab =
  | 'dashboard'
  | 'satellite'
  | 'crops'
  | 'disease'
  | 'soil'
  | 'weather'
  | 'assistant'
  | 'interoperability'
  | 'officer';

interface SidebarProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  currentRole: UserRole;
  selectedPreset: RegionalPreset;
  onSelectPresetModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  currentRole,
  selectedPreset,
  onSelectPresetModal,
}) => {
  return (
    <aside className="w-64 bg-[#1E2640] text-slate-300 flex flex-col justify-between shrink-0 h-screen sticky top-0 border-r border-[#2A3456] select-none z-30">
      {/* Brand Header */}
      <div>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B4A] to-[#FF5330] flex items-center justify-center text-white shadow-lg shadow-[#FF5330]/30 font-black text-xl">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-white text-lg tracking-tight">AgroSathi</span>
              <span className="bg-[#FF6B4A]/20 text-[#FF6B4A] text-[10px] font-bold px-1.5 py-0.5 rounded">AI</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Digital Public Agri-Gov</p>
          </div>
        </div>

        {/* Navigation Categories */}
        <div className="px-4 py-2 space-y-6 overflow-y-auto max-h-[calc(100vh-180px)] scrollbar-none">
          {/* Menu Section */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
              Menu
            </span>

            <button
              onClick={() => onTabChange('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <LayoutDashboard className={`w-4 h-4 ${activeTab === 'dashboard' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>Overview</span>
            </button>

            <button
              onClick={() => onTabChange('satellite')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'satellite'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Activity className={`w-4 h-4 ${activeTab === 'satellite' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>GIS &amp; Satellite</span>
            </button>

            <button
              onClick={() => onTabChange('crops')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'crops'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Layers className={`w-4 h-4 ${activeTab === 'crops' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>Crop Suitability (ML)</span>
            </button>

            <button
              onClick={() => onTabChange('disease')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'disease'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Bug className={`w-4 h-4 ${activeTab === 'disease' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>Leaf Disease Scanner</span>
            </button>
          </div>

          {/* Farm Management Section */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
              Agro Intelligence
            </span>

            <button
              onClick={() => onTabChange('soil')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'soil'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Droplets className={`w-4 h-4 ${activeTab === 'soil' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>Soil Health Matrix</span>
            </button>

            <button
              onClick={() => onTabChange('weather')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'weather'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <CloudRain className={`w-4 h-4 ${activeTab === 'weather' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>Weather &amp; Irrigation</span>
            </button>

            <button
              onClick={() => onTabChange('assistant')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'assistant'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Bot className={`w-4 h-4 ${activeTab === 'assistant' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>AgroSathi Voice AI</span>
            </button>
          </div>

          {/* Network & Public Infrastructure */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
              Network &amp; Admin
            </span>

            <button
              onClick={() => onTabChange('interoperability')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'interoperability'
                  ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Globe className={`w-4 h-4 ${activeTab === 'interoperability' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
              <span>DPI Interoperability</span>
            </button>

            {currentRole === 'officer' && (
              <button
                onClick={() => onTabChange('officer')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'officer'
                    ? 'bg-[#2A3456] text-white shadow-md shadow-black/10'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <Building2 className={`w-4 h-4 ${activeTab === 'officer' ? 'text-[#FF6B4A]' : 'text-slate-400'}`} />
                <span>State Officer Portal</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom User / Farmer Profile Card (Matching Image Style) */}
      <div className="p-4 border-t border-[#2A3456]/60">
        <div
          onClick={onSelectPresetModal}
          className="bg-gradient-to-r from-[#FF6B4A] to-[#FF5330] p-3 rounded-2xl text-white flex items-center justify-between shadow-lg shadow-[#FF5330]/20 cursor-pointer hover:opacity-95 transition-all"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-white/20 border border-white/30 flex items-center justify-center font-bold text-sm text-white shrink-0">
              {selectedPreset.farmerName.charAt(0)}
            </div>
            <div className="min-w-0">
              <span className="font-bold text-xs block truncate text-white">
                {selectedPreset.farmerName}
              </span>
              <span className="text-[10px] text-white/80 block truncate">
                {selectedPreset.district}, {selectedPreset.state}
              </span>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-white/80 shrink-0" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
