'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Sprout,
  Activity,
  Droplets,
  Layers,
  Bug,
  Leaf,
  CloudRain,
  Bot,
  Globe,
  Building2,
  PhoneCall,
  Volume2,
  ShieldCheck,
  Sparkles,
  Menu,
  X,
  LogIn,
  UserPlus
} from 'lucide-react';
import { LanguageCode, UserRole, AgroAdvisoryItem } from '@/lib/types/agriculture';
import { REGIONAL_PRESETS, RegionalPreset } from '@/lib/data/mockAgriData';
import { translations } from '@/lib/translations/agriTranslations';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { saveAdvisoryToCache, getAdvisoryFromCache } from '@/lib/offlineCache';
import { FarmerAuthProvider, useFarmerAuth } from '@/hooks/useFarmerAuth';
import { FarmerAuthModal } from '@/components/auth/FarmerAuthModal';
import { PredictionHistoryModal } from '@/components/dashboard/PredictionHistoryModal';

import { Sidebar, DashboardTab } from '@/components/dashboard/Sidebar';
import { TopNavbar } from '@/components/dashboard/TopNavbar';
import { OverviewDashboard } from '@/components/dashboard/OverviewDashboard';

import { SatelliteMonitoringView } from '@/components/tabs/SatelliteMonitoringView';
import { SoilHealthMatrixView } from '@/components/tabs/SoilHealthMatrixView';
import { DiseaseDiagnosticView } from '@/components/tabs/DiseaseDiagnosticView';
import { CropSuitabilityView } from '@/components/tabs/CropSuitabilityView';
import { WeatherClimateView } from '@/components/tabs/WeatherClimateView';
import { VoiceAssistantView } from '@/components/tabs/VoiceAssistantView';
import { InteroperabilityPortalView } from '@/components/tabs/InteroperabilityPortalView';
import { OfficerDashboardView } from '@/components/tabs/OfficerDashboardView';

function AgroSathiDashboard() {
  const { farmer, isAuthenticated, openAuthModal } = useFarmerAuth();
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('en');
  const [currentRole, setCurrentRole] = useState<UserRole>('farmer');
  const [activeTab, setActiveTab] = useState<DashboardTab>('dashboard');
  const [selectedPreset, setSelectedPreset] = useState<RegionalPreset>(REGIONAL_PRESETS[0]);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Network Connectivity State
  const { isOnline, wasOffline } = useNetworkStatus();

  // Live and Cached AI Advisory State
  const [advisories, setAdvisories] = useState<AgroAdvisoryItem[]>(() => {
    const cached = getAdvisoryFromCache(REGIONAL_PRESETS[0].id, 'en');
    return cached ? cached.advisories : REGIONAL_PRESETS[0].advisories;
  });
  const [aiOverview, setAiOverview] = useState<string>(() => {
    const cached = getAdvisoryFromCache(REGIONAL_PRESETS[0].id, 'en');
    return (
      cached?.overviewText ||
      'Optimal vegetative growth observed via Sentinel-2 NDVI (0.74). Crop vigor high and water balance healthy.'
    );
  });
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);
  const [cachedTimestamp, setCachedTimestamp] = useState<string | null>(() => {
    const cached = getAdvisoryFromCache(REGIONAL_PRESETS[0].id, 'en');
    return cached ? cached.formattedTime : null;
  });
  const [isUsingCachedAdvisory, setIsUsingCachedAdvisory] = useState<boolean>(() => {
    return !!getAdvisoryFromCache(REGIONAL_PRESETS[0].id, 'en');
  });

  const t = translations[currentLanguage] || translations.en;

  // Language change handler with cache lookup
  const handleLanguageChange = (lang: LanguageCode) => {
    setCurrentLanguage(lang);
    const cached = getAdvisoryFromCache(selectedPreset.id, lang);
    if (cached) {
      setAdvisories(cached.advisories);
      if (cached.overviewText) setAiOverview(cached.overviewText);
      setCachedTimestamp(cached.formattedTime);
      setIsUsingCachedAdvisory(true);
    }
  };

  // Background cache priming for offline readiness
  useEffect(() => {
    const cached = getAdvisoryFromCache(selectedPreset.id, currentLanguage);
    if (!cached) {
      const defaultOverview =
        'Optimal vegetative growth observed via Sentinel-2 NDVI (' +
        selectedPreset.satelliteData.ndvi +
        '). Crop moisture balanced. Nitrogen management adjusted for ' +
        selectedPreset.primaryCrop +
        '.';
      saveAdvisoryToCache({
        presetId: selectedPreset.id,
        farmerName: selectedPreset.farmerName,
        primaryCrop: selectedPreset.primaryCrop,
        state: selectedPreset.state,
        district: selectedPreset.district,
        language: currentLanguage,
        advisories: selectedPreset.advisories,
        overviewText: defaultOverview,
      });
    }
  }, [selectedPreset, currentLanguage]);

  // Select Preset Handler
  const handleSelectPreset = (preset: RegionalPreset) => {
    setSelectedPreset(preset);
    const cached = getAdvisoryFromCache(preset.id, currentLanguage);
    if (cached) {
      setAdvisories(cached.advisories);
      if (cached.overviewText) setAiOverview(cached.overviewText);
      setCachedTimestamp(cached.formattedTime);
      setIsUsingCachedAdvisory(true);
    } else {
      setAdvisories(preset.advisories);
      const defOverview =
        'Optimal crop conditions for ' +
        preset.primaryCrop +
        ' in ' +
        preset.district +
        ', ' +
        preset.state +
        '. Multi-source telemetry synchronized.';
      setAiOverview(defOverview);
      const formatted = saveAdvisoryToCache({
        presetId: preset.id,
        farmerName: preset.farmerName,
        primaryCrop: preset.primaryCrop,
        state: preset.state,
        district: preset.district,
        language: currentLanguage,
        advisories: preset.advisories,
        overviewText: defOverview,
      });
      setCachedTimestamp(formatted);
      setIsUsingCachedAdvisory(false);
    }
  };

  // Adjust default tab when role changes
  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'officer') {
      setActiveTab('officer');
    } else {
      setActiveTab('dashboard');
    }
  };

  // Text-To-Speech Audio Voice Handler
  const speakText = useCallback(
    (text: string, targetLang?: LanguageCode) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();

      const langToUse = targetLang || currentLanguage;
      const utterance = new SpeechSynthesisUtterance(text);
      const langVoiceMap: Record<LanguageCode, string> = {
        en: 'en-IN',
        hi: 'hi-IN',
        or: 'or-IN',
        mr: 'mr-IN',
        te: 'te-IN',
        bn: 'bn-IN',
        ta: 'ta-IN',
        pa: 'pa-IN',
      };
      utterance.lang = langVoiceMap[langToUse] || 'hi-IN';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    },
    [currentLanguage]
  );

  // Run Server-side AI Multi-Sensor Diagnostics
  const runAIDiagnostics = async () => {
    setIsLoadingAI(true);
    try {
      const res = await fetch('/api/advisory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmerName: selectedPreset.farmerName,
          location: {
            state: selectedPreset.state,
            district: selectedPreset.district,
            agroClimaticZone: selectedPreset.agroZone,
          },
          primaryCrop: selectedPreset.primaryCrop,
          season: selectedPreset.season,
          soilData: selectedPreset.soilData,
          satelliteData: selectedPreset.satelliteData,
          weatherData: selectedPreset.weatherData,
          language: currentLanguage,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const newAdvisories =
          json.data.advisories && json.data.advisories.length > 0
            ? json.data.advisories
            : selectedPreset.advisories;
        const newOverview = json.data.summaryOverview || aiOverview;

        setAdvisories(newAdvisories);
        setAiOverview(newOverview);
        setIsUsingCachedAdvisory(false);

        const savedTime = saveAdvisoryToCache({
          presetId: selectedPreset.id,
          farmerName: selectedPreset.farmerName,
          primaryCrop: selectedPreset.primaryCrop,
          state: selectedPreset.state,
          district: selectedPreset.district,
          language: currentLanguage,
          advisories: newAdvisories,
          overviewText: newOverview,
        });
        setCachedTimestamp(savedTime);

        if (voiceEnabled && newOverview) {
          speakText(newOverview);
        }
      }
    } catch (err) {
      console.warn('Network error during AI diagnostics:', err);
    } finally {
      setIsLoadingAI(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 flex font-sans selection:bg-[#FF6B4A]/20">
      {/* Desktop Dark Navy Sidebar (Matching Reference Image) */}
      <div className="hidden lg:block shrink-0">
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
          currentRole={currentRole}
          selectedPreset={selectedPreset}
        />
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        />
      )}

      {/* Mobile Slide-out Sidebar */}
      <div
        className={`lg:hidden fixed top-0 bottom-0 left-0 z-50 transform transition-transform duration-300 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setMobileSidebarOpen(false);
          }}
          currentRole={currentRole}
          selectedPreset={selectedPreset}
        />
      </div>

      {/* Main Dashboard Canvas */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Mobile Header Bar with Hamburger */}
        <div className="lg:hidden bg-[#1E2640] px-4 py-3 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 font-black text-sm">
              <span className="text-[#FF6B4A]">AgroSathi</span>
              <span className="text-white">AI</span>
            </div>
          </div>

          <div className="text-xs text-slate-300 font-semibold truncate max-w-[140px]">
            {selectedPreset.district}, {selectedPreset.state}
          </div>
        </div>

        {/* Top Navbar */}
        <TopNavbar
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
          currentRole={currentRole}
          onRoleChange={handleRoleChange}
          voiceEnabled={voiceEnabled}
          onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
          selectedPreset={selectedPreset}
          onSelectPreset={handleSelectPreset}
          onRunDiagnostics={runAIDiagnostics}
          isLoadingAI={isLoadingAI}
        />

        {/* Personalized Farmer Welcome & Registration Reminder Banner */}
        {!isAuthenticated && (
          <div className="mx-4 sm:mx-6 mb-3 p-3 rounded-2xl bg-gradient-to-r from-emerald-900/90 via-slate-900 to-emerald-950 border border-emerald-500/30 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Sprout className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-emerald-300">Welcome to AgroSathi Kisan Portal! </span>
                <span className="text-slate-300">
                  Create your farmer profile to get customized soil card insights, AI disease vision &amp; localized weather telemetry.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => openAuthModal('register')}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 text-xs font-bold shadow hover:opacity-95 transition-opacity flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Create Profile</span>
              </button>
              <button
                onClick={() => openAuthModal('login')}
                className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-colors flex items-center gap-1"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab Content Canvas */}
        <main className="flex-1 px-4 sm:px-6 pb-20 sm:pb-8 max-w-[1600px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <OverviewDashboard
              preset={selectedPreset}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onRunDiagnostics={runAIDiagnostics}
              isLoadingAI={isLoadingAI}
            />
          )}

          {activeTab === 'satellite' && (
            <SatelliteMonitoringView
              preset={selectedPreset}
              currentLanguage={currentLanguage}
            />
          )}

          {activeTab === 'crops' && (
            <CropSuitabilityView
              preset={selectedPreset}
              currentLanguage={currentLanguage}
              onSpeak={speakText}
            />
          )}

          {activeTab === 'disease' && (
            <DiseaseDiagnosticView
              currentLanguage={currentLanguage}
              onSpeak={speakText}
            />
          )}

          {activeTab === 'soil' && (
            <SoilHealthMatrixView
              preset={selectedPreset}
              currentLanguage={currentLanguage}
            />
          )}

          {activeTab === 'weather' && (
            <WeatherClimateView
              preset={selectedPreset}
              currentLanguage={currentLanguage}
            />
          )}

          {activeTab === 'assistant' && (
            <VoiceAssistantView
              preset={selectedPreset}
              currentLanguage={currentLanguage}
              onSpeak={speakText}
            />
          )}

          {activeTab === 'interoperability' && (
            <InteroperabilityPortalView />
          )}

          {activeTab === 'officer' && (
            <OfficerDashboardView
              preset={selectedPreset}
              currentLanguage={currentLanguage}
            />
          )}
        </main>
      </div>

      {/* Farmer Authentication & Profile Creation Modal */}
      <FarmerAuthModal />

      {/* AI Prediction & Diagnostic History Modal (MongoDB Logs) */}
      <PredictionHistoryModal />

      {/* Mobile Floating Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-around z-40 shadow-lg">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            activeTab === 'dashboard'
              ? 'text-[#FF6B4A] font-bold bg-orange-50'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Sprout className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('satellite')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            activeTab === 'satellite'
              ? 'text-[#FF6B4A] font-bold bg-orange-50'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Activity className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">GIS Map</span>
        </button>

        <button
          onClick={() => setActiveTab('disease')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            activeTab === 'disease'
              ? 'text-rose-600 font-bold bg-rose-50'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Bug className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Scan Leaf</span>
        </button>

        <button
          onClick={() => setActiveTab('crops')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            activeTab === 'crops'
              ? 'text-[#FF6B4A] font-bold bg-orange-50'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Layers className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Crop ML</span>
        </button>

        <button
          onClick={() => setActiveTab('assistant')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
            activeTab === 'assistant'
              ? 'text-amber-600 font-bold bg-amber-50'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Bot className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">AgroSathi</span>
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <FarmerAuthProvider>
      <AgroSathiDashboard />
    </FarmerAuthProvider>
  );
}
