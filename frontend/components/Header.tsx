'use client';

import React from 'react';
import {
  Sprout,
  Globe,
  Radio,
  PhoneCall,
  Volume2,
  VolumeX,
  ShieldCheck,
  Building2,
  User,
  FlaskConical,
  Sparkles,
  Wifi,
  WifiOff,
  Database,
} from 'lucide-react';
import { LanguageCode, UserRole } from '@/lib/types/agriculture';
import { translations } from '@/lib/translations/agriTranslations';

interface HeaderProps {
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  isOnline?: boolean;
  cachedTime?: string | null;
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

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  currentRole,
  onRoleChange,
  voiceEnabled,
  onToggleVoice,
  isOnline = true,
  cachedTime,
}) => {
  const t = translations[currentLanguage] || translations.en;

  return (
    <header id="main-header" className="bg-emerald-950 text-white border-b border-emerald-800/80 sticky top-0 z-50 shadow-md">
      {/* Top Banner: DPG / National Network Indicator & Offline/Online Status */}
      <div className="bg-emerald-900/90 text-emerald-100 text-xs px-4 py-1.5 flex flex-wrap items-center justify-between border-b border-emerald-800/50">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-emerald-700/60 text-emerald-200 text-[11px] font-medium px-2 py-0.5 rounded-full border border-emerald-600/40">
            <Radio className="w-3 h-3 text-emerald-300 animate-pulse" />
            Digital Public Good (DPG) • Interoperable Agri-Network
          </span>

          {/* Network Connectivity Status Indicator */}
          {isOnline ? (
            <span
              id="network-status-online-pill"
              className="inline-flex items-center gap-1 bg-emerald-800/80 text-emerald-200 text-[10px] font-medium px-2 py-0.5 rounded-md border border-emerald-600/50"
              title="Connected to high-speed digital public agriculture network"
            >
              <Wifi className="w-3 h-3 text-emerald-400" />
              <span>{t.onlineMode}</span>
            </span>
          ) : (
            <span
              id="network-status-offline-pill"
              className="inline-flex items-center gap-1 bg-amber-900/80 text-amber-200 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-amber-500/60 animate-pulse"
              title="Internet disconnected. Local cached advisory active."
            >
              <WifiOff className="w-3 h-3 text-amber-400" />
              <span>{t.offlineMode}</span>
              {cachedTime && <span className="opacity-80">({cachedTime})</span>}
            </span>
          )}

          <span className="hidden sm:inline text-emerald-300/80 text-[11px]">
            {t.dataProvenance}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {cachedTime && !isOnline && (
            <span className="hidden md:inline-flex items-center gap-1 text-amber-300 text-[11px] bg-amber-950/60 px-2 py-0.5 rounded border border-amber-700/40">
              <Database className="w-3 h-3 text-amber-400" />
              {t.cachedDataNotice}: {cachedTime}
            </span>
          )}
          <a
            id="kisan-helpline-link"
            href="tel:18001801551"
            className="flex items-center gap-1 text-emerald-200 hover:text-white transition-colors text-[11px] bg-emerald-800/70 hover:bg-emerald-700 px-2.5 py-0.5 rounded border border-emerald-600/40"
            title="Kisan Call Center Toll Free"
          >
            <PhoneCall className="w-3 h-3 text-amber-300" />
            <span className="font-semibold text-amber-200">1800-180-1551</span>
            <span className="hidden md:inline text-emerald-200">(Toll-Free Kisan Help)</span>
          </a>
          <span className="hidden lg:inline-flex items-center gap-1 text-emerald-300 text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            NDEAR Compliant
          </span>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Brand & Logo */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 p-0.5 shadow-lg shadow-emerald-950/40 flex items-center justify-center">
              <div className="w-full h-full bg-emerald-900 rounded-[10px] flex items-center justify-center">
                <Sprout className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  {t.appName}
                  <span className="text-[11px] font-semibold tracking-normal uppercase bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent border border-emerald-500/40 px-1.5 py-0.2 rounded">
                    AI
                  </span>
                </h1>
                <span className="text-[10px] bg-emerald-800/80 text-emerald-200 px-2 py-0.5 rounded-full font-medium hidden sm:inline-block">
                  v2.4 Live
                </span>
              </div>
              <p className="text-xs text-emerald-300/90 hidden sm:block font-medium">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Mobile language & Voice toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="voice-toggle-mobile"
              onClick={onToggleVoice}
              className={`p-2 rounded-lg text-xs font-medium border transition-all ${
                voiceEnabled
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : 'bg-emerald-900/70 text-emerald-300 border-emerald-700'
              }`}
              title={voiceEnabled ? 'Voice Guidance Active' : 'Enable Voice Audio'}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <select
              id="language-select-mobile"
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="bg-emerald-900 border border-emerald-700 text-emerald-100 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.native} ({lang.label})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Controls: Role Switcher, Voice toggle, and Language Picker */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Stakeholder Role Switcher */}
          <div className="bg-emerald-900/90 p-1 rounded-xl border border-emerald-800 flex items-center shadow-inner">
            <button
              id="role-farmer-btn"
              onClick={() => onRoleChange('farmer')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                currentRole === 'farmer'
                  ? 'bg-emerald-500 text-emerald-950 font-bold shadow'
                  : 'text-emerald-300 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>{t.roleFarmer}</span>
            </button>

            <button
              id="role-officer-btn"
              onClick={() => onRoleChange('officer')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                currentRole === 'officer'
                  ? 'bg-emerald-500 text-emerald-950 font-bold shadow'
                  : 'text-emerald-300 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.roleOfficer}</span>
            </button>

            <button
              id="role-researcher-btn"
              onClick={() => onRoleChange('researcher')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                currentRole === 'researcher'
                  ? 'bg-emerald-500 text-emerald-950 font-bold shadow'
                  : 'text-emerald-300 hover:text-white'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.roleResearcher}</span>
              <span className="sm:hidden">State Portal</span>
            </button>
          </div>

          {/* Desktop Voice Readout Toggle */}
          <button
            id="voice-toggle-desktop"
            onClick={onToggleVoice}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
              voiceEnabled
                ? 'bg-emerald-700 text-emerald-100 border-emerald-500 shadow-sm'
                : 'bg-emerald-900/80 text-emerald-300/80 border-emerald-800 hover:border-emerald-700'
            }`}
            title="Read out advisories via audio voice synthesis"
          >
            {voiceEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
                <span>Voice Audio On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Voice Audio Off</span>
              </>
            )}
          </button>

          {/* Desktop Language Selector */}
          <div className="hidden md:flex items-center gap-1.5 bg-emerald-900/90 border border-emerald-800 rounded-xl px-2.5 py-1">
            <Globe className="w-3.5 h-3.5 text-emerald-300" />
            <select
              id="language-select-desktop"
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="bg-transparent text-emerald-100 text-xs font-medium focus:outline-none cursor-pointer pr-1"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-emerald-950 text-white">
                  {lang.native} • {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
