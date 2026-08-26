'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Sprout,
  LogIn,
  UserPlus,
  AlertCircle,
  CheckCircle2,
  Lock,
  Mail,
  User,
  Phone,
  MapPin,
  Trees,
  Sparkles,
  ArrowRight,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { useFarmerAuth } from '@/hooks/useFarmerAuth';

const INDIAN_STATES = [
  'Odisha',
  'Punjab',
  'Maharashtra',
  'Andhra Pradesh',
  'Madhya Pradesh',
  'Uttar Pradesh',
  'Haryana',
  'Karnataka',
  'Tamil Nadu',
  'West Bengal',
  'Gujarat',
  'Rajasthan',
  'Bihar',
  'Telangana',
];

const MAJOR_CROPS = [
  'Rice',
  'Wheat',
  'Cotton',
  'Maize',
  'Mustard',
  'Sugarcane',
  'Groundnut',
  'Soybean',
  'Chickpea (Chana)',
  'Pigeon Pea (Arhar/Tur)',
  'Black Gram (Urad)',
  'Green Gram (Moong)',
  'Tomato',
  'Potato',
  'Onion',
  'Chilli',
  'Jute',
  'Banana',
];

const SOIL_TYPES = [
  'Alluvial Clay Loam',
  'Black Cotton / Regur',
  'Red & Yellow Soil',
  'Laterite Soil',
  'Sandy Loam / Arid',
  'Coastal Saline / Alluvium',
  'Mountain / Forest Soil',
];

const IRRIGATION_METHODS = [
  'Canal Gravity Flow',
  'Borewell / Tube Well',
  'Rainfed Monsoon Only',
  'Drip Micro-Irrigation',
  'Sprinkler System',
  'Farm Pond / Check Dam',
];

const FARMING_SYSTEMS = [
  'Regenerative / Natural (ZBNF)',
  'Certified Organic',
  'Conventional High-Yield',
  'Integrated Crop-Livestock',
];

export const FarmerAuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalTab,
    prefilledEmail,
    login,
    register,
  } = useFarmerAuth();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<'farmer' | 'officer'>('farmer');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showRegisterPrompt, setShowRegisterPrompt] = useState(false);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form State (Farmer)
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regState, setRegState] = useState('Odisha');
  const [regDistrict, setRegDistrict] = useState('Cuttack');
  const [regVillage, setRegVillage] = useState('');
  const [regPrimaryCrop, setRegPrimaryCrop] = useState('Rice');
  const [regFarmSize, setRegFarmSize] = useState('3.5');
  const [regSoilType, setRegSoilType] = useState('Alluvial Clay Loam');
  const [regIrrigation, setRegIrrigation] = useState('Canal Gravity Flow');
  const [regFarmingPractice, setRegFarmingPractice] = useState('Regenerative / Natural (ZBNF)');
  const [regKisanId, setRegKisanId] = useState('');

  // Register Form State (Officer)
  const [officerId, setOfficerId] = useState('');
  const [officerDesignation, setOfficerDesignation] = useState('Block Agriculture Officer');
  const [officerDepartment, setOfficerDepartment] = useState("Department of Agriculture & Farmers' Empowerment");

  useEffect(() => {
    if (isAuthModalOpen) {
      setActiveTab(authModalTab);
      setErrorMessage(null);
      setSuccessMessage(null);
      setShowRegisterPrompt(false);
      if (prefilledEmail) {
        setLoginEmail(prefilledEmail);
        setRegEmail(prefilledEmail);
      }
    }
  }, [isAuthModalOpen, authModalTab, prefilledEmail]);

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setShowRegisterPrompt(false);

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMessage('Please provide both email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await login({
        email: loginEmail.trim(),
        password: loginPassword.trim(),
      });

      if (!res.success) {
        setErrorMessage(res.message);
        if (res.suggestRegister) {
          setShowRegisterPrompt(true);
        }
      } else {
        setSuccessMessage(res.message);
      }
    } catch {
      setErrorMessage('An unexpected error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!regFullName.trim()) {
      setErrorMessage('Please enter full name.');
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (regPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }
    if (!regDistrict.trim()) {
      setErrorMessage('Please enter district.');
      return;
    }

    setSubmitting(true);
    try {
      const payload: any = {
        full_name: regFullName.trim(),
        email: regEmail.trim(),
        password: regPassword.trim(),
        phone: regPhone.trim() || undefined,
        role: selectedRole,
        state: regState,
        district: regDistrict.trim(),
        village: regVillage.trim() || undefined,
      };

      if (selectedRole === 'farmer') {
        payload.primary_crop = regPrimaryCrop;
        payload.farm_size_acres = parseFloat(regFarmSize) || 2.5;
        payload.soil_type = regSoilType;
        payload.irrigation_type = regIrrigation;
        payload.farming_practice = regFarmingPractice;
        payload.kisan_id = regKisanId.trim() || undefined;
      } else {
        payload.officerId = officerId.trim() || `KVK-${regDistrict.slice(0, 3).toUpperCase()}-2026-042`;
        payload.designation = officerDesignation;
        payload.department = officerDepartment;
        payload.assignedState = regState;
        payload.assignedDistrict = regDistrict.trim();
      }

      const res = await register(payload);

      if (!res.success) {
        setErrorMessage(res.message);
      } else {
        setSuccessMessage(res.message);
      }
    } catch {
      setErrorMessage('Registration failed. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  const switchToRegisterWithEmail = () => {
    setRegEmail(loginEmail);
    setActiveTab('register');
    setShowRegisterPrompt(false);
    setErrorMessage(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-slate-900 via-slate-900/98 to-slate-950 border border-emerald-500/30 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-emerald-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Sprout className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-wide">AgroSathi Authentication Hub</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                  Farmer & KVK Console
                </span>
              </div>
              <p className="text-xs text-slate-400">Personalized AI Advisory, Soil Health & Remote Sensing</p>
            </div>
          </div>

          <button
            onClick={closeAuthModal}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="px-6 pt-4 bg-slate-900/60 border-b border-slate-800/80 flex gap-2">
          <button
            onClick={() => {
              setActiveTab('login');
              setErrorMessage(null);
              setShowRegisterPrompt(false);
            }}
            className={`pb-3 px-4 text-sm font-semibold flex items-center gap-2 transition-all relative ${
              activeTab === 'login'
                ? 'text-emerald-400 border-b-2 border-emerald-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </button>

          <button
            onClick={() => {
              setActiveTab('register');
              setErrorMessage(null);
              setShowRegisterPrompt(false);
            }}
            className={`pb-3 px-4 text-sm font-semibold flex items-center gap-2 transition-all relative ${
              activeTab === 'register'
                ? 'text-emerald-400 border-b-2 border-emerald-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            Create Account
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {/* Role Selector Toggle */}
          <div className="p-1.5 rounded-xl bg-slate-800/80 border border-slate-700 grid grid-cols-2 gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => setSelectedRole('farmer')}
              className={`py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
                selectedRole === 'farmer'
                  ? 'bg-emerald-500 text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sprout className="w-4 h-4" />
              <span>🌾 I am a Farmer (Kisan)</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('officer')}
              className={`py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
                selectedRole === 'officer'
                  ? 'bg-emerald-500 text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>🏛️ Agriculture Officer (KVK)</span>
            </button>
          </div>

          {/* Smart Unregistered User Suggestion Alert */}
          {showRegisterPrompt && (
            <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-200 space-y-3 animate-in zoom-in-95 duration-200">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-amber-300">Account Not Found</h4>
                  <p className="text-xs text-amber-200/90 mt-0.5">
                    No registered profile was found for <strong className="text-white">{loginEmail}</strong>. Please register first.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={switchToRegisterWithEmail}
                className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow hover:opacity-95 transition-opacity"
              >
                <span>Register with {loginEmail}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && !showRegisterPrompt && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. user@agrosathi.in"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter your account password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all disabled:opacity-50"
              >
                {submitting ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Sign In ({selectedRole === 'officer' ? 'Agriculture Officer' : 'Farmer'})</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-emerald-400" />
                    {selectedRole === 'officer' ? 'Officer Full Name *' : "Farmer's Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Ramesh Chandra Sahoo"
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-emerald-400" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. officer@odisha.gov.in"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    Password (min 6 chars) *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +91 94371 XXXXX"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>
              </div>

              {/* OFFICER SPECIFIC FIELDS */}
              {selectedRole === 'officer' && (
                <div className="p-3 rounded-xl bg-slate-800/40 border border-emerald-500/40 space-y-3">
                  <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Official Officer Credentials & Jurisdiction
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Official Employee / Officer ID</label>
                      <input
                        type="text"
                        placeholder="e.g. KVK-ODI-2026-042"
                        value={officerId}
                        onChange={(e) => setOfficerId(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Designation</label>
                      <select
                        value={officerDesignation}
                        onChange={(e) => setOfficerDesignation(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      >
                        <option value="Block Agriculture Officer">Block Agriculture Officer (BAO)</option>
                        <option value="Plant Protection Specialist">Plant Protection Specialist (KVK)</option>
                        <option value="District Agriculture Officer">District Agriculture Officer (DAO)</option>
                        <option value="Agronomy Scientist">Agronomy Scientist</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[11px] text-slate-300 mb-1">Department / Organization</label>
                      <input
                        type="text"
                        value={officerDepartment}
                        onChange={(e) => setOfficerDepartment(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Location Group */}
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-3">
                <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  Jurisdiction & Location
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">State *</label>
                    <select
                      value={regState}
                      onChange={(e) => setRegState(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                    >
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">Assigned District *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cuttack"
                      value={regDistrict}
                      onChange={(e) => setRegDistrict(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">Village / Office Address</label>
                    <input
                      type="text"
                      placeholder="e.g. Salepur / DAO Office"
                      value={regVillage}
                      onChange={(e) => setRegVillage(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* FARMER SPECIFIC FIELDS */}
              {selectedRole === 'farmer' && (
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-3">
                  <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                    <Trees className="w-3.5 h-3.5" />
                    Crop & Soil Parameters
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Primary Crop *</label>
                      <select
                        value={regPrimaryCrop}
                        onChange={(e) => setRegPrimaryCrop(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      >
                        {MAJOR_CROPS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Farm Area (Acres) *</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0.1"
                        required
                        placeholder="e.g. 3.5"
                        value={regFarmSize}
                        onChange={(e) => setRegFarmSize(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Soil Type</label>
                      <select
                        value={regSoilType}
                        onChange={(e) => setRegSoilType(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      >
                        {SOIL_TYPES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Irrigation Method</label>
                      <select
                        value={regIrrigation}
                        onChange={(e) => setRegIrrigation(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      >
                        {IRRIGATION_METHODS.map((im) => (
                          <option key={im} value={im}>
                            {im}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Farming System</label>
                      <select
                        value={regFarmingPractice}
                        onChange={(e) => setRegFarmingPractice(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      >
                        {FARMING_SYSTEMS.map((fs) => (
                          <option key={fs} value={fs}>
                            {fs}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Kisan ID / Soil Card</label>
                      <input
                        type="text"
                        placeholder="e.g. OD-CUT-2026-88"
                        value={regKisanId}
                        onChange={(e) => setRegKisanId(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all disabled:opacity-50"
              >
                {submitting ? (
                  <span>Registering Profile...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Create {selectedRole === 'officer' ? 'Officer' : 'Farmer'} Profile & Enter AgroSathi</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
