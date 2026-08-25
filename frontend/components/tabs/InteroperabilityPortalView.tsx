'use client';

import React, { useState } from 'react';
import {
  Globe,
  Radio,
  Layers,
  Code2,
  Database,
  Building2,
  CheckCircle2,
  Sparkles,
  Play,
  Copy,
  Check,
  Plus,
  ExternalLink,
  ShieldCheck,
  FlaskConical,
  RefreshCw,
} from 'lucide-react';
import { FEDERATED_STATES_DATA, REUSABLE_AI_MODELS } from '@/lib/data/mockAgriData';
import { ReusableAIModel, StateDataExchangeRecord } from '@/lib/types/agriculture';

export const InteroperabilityPortalView: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'federation' | 'models' | 'api_explorer' | 'schemas'>('federation');
  const [selectedModel, setSelectedModel] = useState<ReusableAIModel>(REUSABLE_AI_MODELS[0]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // API Explorer State
  const [apiEndpoint, setApiEndpoint] = useState<string>('/api/v1/crops?season=Kharif');
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [isLoadingApi, setIsLoadingApi] = useState<boolean>(false);

  // New Model Registration Modal State
  const [showRegisterModal, setShowRegisterModal] = useState<boolean>(false);
  const [newModelForm, setNewModelForm] = useState({
    name: '',
    version: 'v1.0.0',
    ownerStateOrg: '',
    category: 'Disease Vision' as const,
    supportedCrops: 'Paddy, Maize',
    targetAgroZone: 'Eastern Plains',
    accuracyMetric: '92.5% F1-Score',
  });
  const [registeredSuccessMsg, setRegisteredSuccessMsg] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const runApiQuery = async (endpoint: string) => {
    setIsLoadingApi(true);
    setApiEndpoint(endpoint);
    try {
      const res = await fetch(endpoint);
      const json = await res.json();
      setApiResponse(JSON.stringify(json, null, 2));
    } catch (err: any) {
      setApiResponse(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsLoadingApi(false);
    }
  };

  const handleRegisterModel = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newModelForm,
          supportedCrops: newModelForm.supportedCrops.split(',').map((s) => s.trim()),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setRegisteredSuccessMsg(`Model successfully registered under ID: ${json.registeredModel.id}`);
        setTimeout(() => {
          setShowRegisterModal(false);
          setRegisteredSuccessMsg(null);
        }, 2000);
      }
    } catch (err: any) {
      alert(`Registration failed: ${err.message}`);
    }
  };

  return (
    <div id="interoperability-tab" className="space-y-6">
      {/* Top DPG Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-stone-900 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-emerald-800 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                Digital Public Good (DPG Standard)
              </span>
              <span className="text-xs text-stone-300">
                Open Agricultural Data & AI Architecture
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              National Interoperability & Cross-State AI Exchange
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200/90 max-w-3xl leading-relaxed">
              Enables seamless sharing of soil telemetry, hyper-local weather models, and trained machine learning vision weights across Indian state agricultural universities without vendor lock-in.
            </p>
          </div>

          <button
            onClick={() => setShowRegisterModal(true)}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md active:scale-95 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Register State AI Model</span>
          </button>
        </div>

        {/* Global Network Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-emerald-800/80 text-xs">
          <div>
            <span className="text-emerald-300/70 uppercase text-[10px] font-bold block">Connected States</span>
            <span className="text-xl font-black text-white">{FEDERATED_STATES_DATA.length} States Active</span>
          </div>
          <div>
            <span className="text-emerald-300/70 uppercase text-[10px] font-bold block">Reusable AI Models</span>
            <span className="text-xl font-black text-amber-300">{REUSABLE_AI_MODELS.length} Published</span>
          </div>
          <div>
            <span className="text-emerald-300/70 uppercase text-[10px] font-bold block">Total Farms Served</span>
            <span className="text-xl font-black text-white">1.3M+ Digitally Mapped</span>
          </div>
          <div>
            <span className="text-emerald-300/70 uppercase text-[10px] font-bold block">Standard Protocol</span>
            <span className="text-xl font-black text-emerald-300">NDEAR / Agri-DPI</span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-stone-200 shadow-sm text-xs font-bold">
        <button
          onClick={() => setSelectedTab('federation')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            selectedTab === 'federation'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Cross-State Federation ({FEDERATED_STATES_DATA.length})</span>
        </button>

        <button
          onClick={() => setSelectedTab('models')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            selectedTab === 'models'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span>Reusable AI Model Registry ({REUSABLE_AI_MODELS.length})</span>
        </button>

        <button
          onClick={() => {
            setSelectedTab('api_explorer');
            if (!apiResponse) runApiQuery('/api/v1/crops?season=Kharif');
          }}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            selectedTab === 'api_explorer'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Live REST API Explorer</span>
        </button>

        <button
          onClick={() => setSelectedTab('schemas')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            selectedTab === 'schemas'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>Open Schemas & Governance</span>
        </button>
      </div>

      {/* TAB 1: Cross-State Federation Network */}
      {selectedTab === 'federation' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-stone-900">
              Federated State Agricultural Portals & Synchronized Nodes
            </h3>
            <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-semibold">
              All 6 Nodes Online • Sync Latency &lt; 50ms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEDERATED_STATES_DATA.map((st) => (
              <div
                key={st.stateCode}
                className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-sm hover:border-emerald-300 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center text-xs">
                      {st.stateCode}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-stone-900">{st.stateName}</h4>
                      <span className="text-[11px] text-stone-400 font-mono">
                        {st.lastFederationSync}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    {st.apiHealthStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-stone-50 p-2 rounded-lg border border-stone-100">
                    <span className="text-stone-400 text-[10px] font-semibold uppercase block">Registered Farms</span>
                    <span className="font-bold text-stone-800">{st.totalFarmsRegistered.toLocaleString()}</span>
                  </div>
                  <div className="bg-stone-50 p-2 rounded-lg border border-stone-100">
                    <span className="text-stone-400 text-[10px] font-semibold uppercase block">Avg Soil Health</span>
                    <span className="font-bold text-emerald-700">{st.averageSoilHealthScore} / 100</span>
                  </div>
                </div>

                {/* Shared Categories */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                    Federated Data Feeds:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {st.connectedDataCategories.map((cat, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Reusable AI Model Registry */}
      {selectedTab === 'models' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 5 Cols: Model List */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-sm font-bold text-stone-700 uppercase tracking-wider">
              Published Reusable AI Models
            </h3>

            <div className="space-y-2.5">
              {REUSABLE_AI_MODELS.map((model) => {
                const isSelected = selectedModel.id === model.id;
                return (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all space-y-1.5 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200'
                        : 'bg-white border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase bg-stone-100 text-stone-700 px-2 py-0.5 rounded">
                        {model.category}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        {model.version}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-stone-900">{model.name}</h4>
                    <p className="text-xs text-stone-500 line-clamp-1">{model.ownerStateOrg}</p>
                    <div className="text-[11px] font-semibold text-emerald-800 pt-1 flex items-center justify-between">
                      <span>Acc: {model.accuracyMetric.split(' on ')[0]}</span>
                      <span className="text-stone-400 font-normal">
                        {model.totalInferences.toLocaleString()} runs
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Selected Model Card & Inference Playground */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    {selectedModel.category} Model
                  </span>
                  <h3 className="text-lg font-black text-stone-900 mt-1">{selectedModel.name}</h3>
                  <p className="text-xs text-stone-500">{selectedModel.ownerStateOrg}</p>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-stone-900 block">{selectedModel.version}</span>
                  <span className="text-[11px] text-stone-400">{selectedModel.license}</span>
                </div>
              </div>

              {/* Model Specifications */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                  <span className="text-stone-400 text-[10px] uppercase font-bold block">Validated Accuracy</span>
                  <span className="font-bold text-emerald-800">{selectedModel.accuracyMetric}</span>
                </div>

                <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                  <span className="text-stone-400 text-[10px] uppercase font-bold block">Target Zone</span>
                  <span className="font-bold text-stone-800">{selectedModel.targetAgroZone}</span>
                </div>
              </div>

              {/* Crops Supported */}
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
                  Supported Crop Varietals:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedModel.supportedCrops.map((c, i) => (
                    <span key={i} className="text-xs bg-stone-100 text-stone-800 px-2.5 py-1 rounded-lg border">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Input / Output Schema Specification */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                    API Endpoint & Schemas:
                  </span>
                  <button
                    onClick={() => handleCopy(selectedModel.apiEndpoint, 'endpoint')}
                    className="text-xs text-emerald-700 hover:text-emerald-900 font-semibold flex items-center gap-1"
                  >
                    {copiedKey === 'endpoint' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    Copy Path
                  </button>
                </div>

                <div className="bg-stone-900 text-emerald-400 font-mono text-xs p-3 rounded-xl overflow-x-auto">
                  <p className="text-stone-400">{'// Inference Endpoint'}</p>
                  <p className="font-bold text-white mb-2">POST {selectedModel.apiEndpoint}</p>
                  <p className="text-stone-400">{'// Input Contract'}</p>
                  <pre className="text-emerald-300">{selectedModel.inputSchema}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Live REST API Explorer */}
      {selectedTab === 'api_explorer' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-stone-900">
                Live REST API Playground (Standardized Endpoints)
              </h3>
              <p className="text-xs text-stone-500">
                Test interoperable data retrieval directly against server endpoints
              </p>
            </div>
          </div>

          {/* Quick Preset Query Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'GET /api/v1/crops', path: '/api/v1/crops?season=Kharif' },
              { label: 'GET /api/v1/soil (Odisha)', path: '/api/v1/soil?state=Odisha' },
              { label: 'GET /api/v1/weather', path: '/api/v1/weather?regionId=odisha-cuttack' },
              { label: 'GET /api/v1/models', path: '/api/v1/models' },
              { label: 'GET /api/interoperability?type=schemas', path: '/api/interoperability?type=schemas' },
            ].map((preset, idx) => (
              <button
                key={idx}
                onClick={() => runApiQuery(preset.path)}
                className={`text-xs px-3 py-1.5 rounded-xl font-mono transition-all border ${
                  apiEndpoint === preset.path
                    ? 'bg-emerald-900 text-emerald-200 border-emerald-700'
                    : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Response Output Box */}
          <div className="relative bg-stone-950 text-stone-100 font-mono text-xs rounded-2xl p-4 overflow-hidden border border-stone-800">
            <div className="flex items-center justify-between pb-2 border-b border-stone-800 mb-3">
              <span className="text-emerald-400 font-bold">200 OK • Response JSON</span>
              <button
                onClick={() => handleCopy(apiResponse || '', 'api-resp')}
                className="text-stone-400 hover:text-white flex items-center gap-1"
              >
                {copiedKey === 'api-resp' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                Copy Output
              </button>
            </div>

            {isLoadingApi ? (
              <div className="py-12 flex items-center justify-center gap-2 text-stone-400">
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
                <span>Executing API query...</span>
              </div>
            ) : (
              <pre className="max-h-80 overflow-y-auto text-emerald-300 leading-relaxed">
                {apiResponse || '// Select or execute an endpoint above'}
              </pre>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: Open Schemas & Governance */}
      {selectedTab === 'schemas' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-stone-900">
            AgriDPI Interoperability Schema Specifications
          </h3>
          <p className="text-xs text-stone-500">
            Standard JSON Schemas ensuring plug-and-play cross-state interoperability under the National Digital Agriculture Blueprint.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 space-y-2">
              <span className="text-xs font-bold text-stone-900 block flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                SoilHealthCardSchema (v1.0)
              </span>
              <p className="text-xs text-stone-600">
                Standardizes pH, N-P-K, organic carbon percentage, electrical conductivity, and micronutrient concentrations.
              </p>
              <code className="text-[11px] text-emerald-800 bg-white p-2 rounded border block">
                https://agrosathi.gov.in/schemas/v1/soil-card.json
              </code>
            </div>

            <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 space-y-2">
              <span className="text-xs font-bold text-stone-900 block flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                SatelliteTelemetrySchema (v1.0)
              </span>
              <p className="text-xs text-stone-600">
                Standardizes multi-spectral Sentinel-2 NDVI, NDWI, EVI, surface soil moisture, and thermal stress indices.
              </p>
              <code className="text-[11px] text-teal-800 bg-white p-2 rounded border block">
                https://agrosathi.gov.in/schemas/v1/satellite-telemetry.json
              </code>
            </div>
          </div>
        </div>
      )}

      {/* Model Registration Dialog Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-stone-900">
                  Register State Agri-AI Model
                </h3>
                <p className="text-xs text-stone-500">
                  Publish to National Digital Agriculture Model Registry
                </p>
              </div>
              <button
                onClick={() => setShowRegisterModal(false)}
                className="text-stone-400 hover:text-stone-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            {registeredSuccessMsg ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>{registeredSuccessMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleRegisterModel} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Model Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Groundnut Tikka Spot Vision Classifier"
                    value={newModelForm.name}
                    onChange={(e) => setNewModelForm({ ...newModelForm, name: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-medium text-stone-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Owner University / Org</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ANGRAU / TNAU"
                      value={newModelForm.ownerStateOrg}
                      onChange={(e) => setNewModelForm({ ...newModelForm, ownerStateOrg: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-medium text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Accuracy / F1 Metric</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 94.2% F1-Score"
                      value={newModelForm.accuracyMetric}
                      onChange={(e) => setNewModelForm({ ...newModelForm, accuracyMetric: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-medium text-stone-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Supported Crops</label>
                  <input
                    type="text"
                    placeholder="Groundnut, Sesame, Mustard"
                    value={newModelForm.supportedCrops}
                    onChange={(e) => setNewModelForm({ ...newModelForm, supportedCrops: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-medium text-stone-900"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRegisterModal(false)}
                    className="px-4 py-2 rounded-xl bg-stone-100 text-stone-600 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-md"
                  >
                    Publish to DPG Registry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
