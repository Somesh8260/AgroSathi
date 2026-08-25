'use client';

import React, { useState } from 'react';
import {
  Search,
  Moon,
  Sun,
  Bell,
  LogOut,
  LogIn,
  History,
  Volume2,
  VolumeX,
  Globe,
  MapPin,
  Wifi,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { LanguageCode, UserRole } from '@/lib/types/agriculture';
import { REGIONAL_PRESETS, RegionalPreset } from '@/lib/data/mockAgriData';
import { useFarmerAuth } from '@/hooks/useFarmerAuth';

interface TopNavbarProps {
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  selectedPreset: RegionalPreset;
  onSelectPreset: (p: RegionalPreset) => void;
  onRunDiagnostics?: () => void;
  isLoadingAI?: boolean;
}

const LANGUAGES: Array<{ code: LanguageCode; label: string; native: string }> = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
];

export const TopNavbar: React.FC<TopNavbarProps> = ({
  currentLanguage,
  onLanguageChange,
  currentRole,
  onRoleChange,
  voiceEnabled,
  onToggleVoice,
  selectedPreset,
  onSelectPreset,
  onRunDiagnostics,
  isLoadingAI = false,
}) => {
  const { farmer, openAuthModal, logout, openHistoryModal, predictionHistory } = useFarmerAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-transparent px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Search Input (Matching Productly Pill Search Style) */}
      <div className="relative flex-1 max-w-md">
        <div className="relative">
          <input
            type="text"
            placeholder="Search farm plots, crop diagnosis, soil nutrients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-slate-700 placeholder-slate-400 pl-5 pr-11 py-2.5 rounded-full text-xs font-medium border border-slate-200/80 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20 focus:border-[#FF6B4A] transition-all"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Action Controls Toolbar */}
      <div className="flex items-center gap-3 self-end md:self-auto">
        {/* Farm Location Preset Switcher */}
        <div className="relative bg-white border border-slate-200/80 rounded-full px-3 py-1.5 shadow-sm flex items-center gap-1.5 text-xs text-slate-700">
          <MapPin className="w-3.5 h-3.5 text-[#FF6B4A]" />
          <select
            value={selectedPreset.id}
            onChange={(e) => {
              const p = REGIONAL_PRESETS.find((item) => item.id === e.target.value);
              if (p) onSelectPreset(p);
            }}
            className="bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
          >
            {REGIONAL_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.district}, {p.state} ({p.primaryCrop})
              </option>
            ))}
          </select>
        </div>

        {/* Language Selector Pill */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="bg-white hover:bg-slate-50 border border-slate-200/80 rounded-full px-3 py-2 shadow-sm text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-all"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span>{LANGUAGES.find((l) => l.code === currentLanguage)?.native || 'EN'}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onLanguageChange(lang.code);
                    setShowLangMenu(false);
                  }}
                  className={`w-full text-left px-3.5 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-slate-50 transition-colors ${
                    currentLanguage === lang.code ? 'text-[#FF6B4A] font-bold bg-orange-50/50' : 'text-slate-700'
                  }`}
                >
                  <span>{lang.native}</span>
                  <span className="text-[10px] text-slate-400">{lang.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Voice Assistant Toggle Pill */}
        <button
          onClick={onToggleVoice}
          className={`w-9 h-9 rounded-full flex items-center justify-center border shadow-sm transition-all ${
            voiceEnabled
              ? 'bg-[#FF6B4A] text-white border-[#FF6B4A]'
              : 'bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50'
          }`}
          title={voiceEnabled ? 'Voice Assist Active' : 'Enable Voice Assistant'}
        >
          {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Notification Bell with Badge */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80 flex items-center justify-center shadow-sm relative transition-all"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF6B4A] ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-3.5 z-50 text-xs space-y-2 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-900">Farm Alerts &amp; Telemetry</span>
                <span className="text-[10px] text-[#FF6B4A] font-semibold">3 New</span>
              </div>
              <div className="space-y-2">
                <div className="p-2 bg-emerald-50 rounded-xl border border-emerald-100">
                  <strong className="block text-emerald-900 font-bold">🌾 Crop Health Vigor High</strong>
                  <span className="text-[11px] text-emerald-700">Sentinel-2 NDVI 0.74 indicates optimal growth.</span>
                </div>
                <div className="p-2 bg-blue-50 rounded-xl border border-blue-100">
                  <strong className="block text-blue-900 font-bold">💧 Rain Outlook 38mm</strong>
                  <span className="text-[11px] text-blue-700">Heavy rainfall forecast Tuesday. Hold chemical spray.</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Prediction History Button (MongoDB Logs) */}
        {farmer && (
          <button
            onClick={openHistoryModal}
            className="hidden md:flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-700 text-emerald-300 hover:text-white border border-emerald-500/30 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm transition-all"
            title="View AI Prediction & Diagnostic History (MongoDB)"
          >
            <History className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Logs</span>
            {predictionHistory && predictionHistory.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-500 text-slate-950 font-bold text-[10px]">
                {predictionHistory.length}
              </span>
            )}
          </button>
        )}

        {/* Farmer Profile / Auth Button */}
        {farmer ? (
          <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/30 rounded-full pl-2.5 pr-1.5 py-1 shadow-sm">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-slate-950 font-black text-[11px]">
              {farmer.full_name.charAt(0).toUpperCase()}
            </div>
            <div className="hidden lg:flex flex-col text-left pr-1">
              <span className="text-[11px] font-bold text-white leading-tight max-w-[120px] truncate">
                {farmer.full_name}
              </span>
              <span className="text-[9px] text-emerald-300/80 leading-none">
                {farmer.district}, {farmer.primary_crop}
              </span>
            </div>
            <button
              onClick={logout}
              className="p-1 rounded-full text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => openAuthModal('login')}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 rounded-full px-4 py-2 text-xs font-bold shadow-md shadow-emerald-500/20 flex items-center gap-1.5 transition-all"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Farmer Sign In</span>
          </button>
        )}

        {/* Role Toggle / Quick Action Button */}
        <button
          onClick={() => onRoleChange(currentRole === 'farmer' ? 'officer' : 'farmer')}
          className="bg-white hover:bg-slate-50 text-slate-700 hover:text-emerald-700 border border-slate-200/80 rounded-full px-3.5 py-2 text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span className="hidden sm:inline">Role:</span> {currentRole === 'farmer' ? 'Farmer' : 'Officer'}
        </button>
      </div>
    </header>
  );
};

export default TopNavbar;
