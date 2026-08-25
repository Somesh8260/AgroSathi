'use client';

import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Sprout,
  Droplets,
  Satellite,
  CloudRain,
  ShieldCheck,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Filter,
  Search,
  CheckCircle2,
  Calendar,
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { RegionalPreset } from '@/lib/data/mockAgriData';
import { DashboardTab } from './Sidebar';

interface OverviewDashboardProps {
  preset: RegionalPreset;
  onNavigateTab: (tab: DashboardTab) => void;
  onRunDiagnostics: () => void;
  isLoadingAI: boolean;
}

const TELEMETRY_TREND_DATA = [
  { month: 'Jan', ndvi: 0.28, moisture: 22, yieldTrend: 1.8, temp: 19 },
  { month: 'Feb', ndvi: 0.32, moisture: 25, yieldTrend: 2.1, temp: 22 },
  { month: 'Mar', ndvi: 0.40, moisture: 30, yieldTrend: 2.6, temp: 27 },
  { month: 'Apr', ndvi: 0.38, moisture: 24, yieldTrend: 2.5, temp: 33 },
  { month: 'May', ndvi: 0.52, moisture: 38, yieldTrend: 3.2, temp: 36 },
  { month: 'Jun', ndvi: 0.68, moisture: 45, yieldTrend: 3.8, temp: 31 },
  { month: 'Jul', ndvi: 0.74, moisture: 48, yieldTrend: 4.2, temp: 28 },
  { month: 'Aug', ndvi: 0.78, moisture: 46, yieldTrend: 4.3, temp: 29 },
  { month: 'Sep', ndvi: 0.72, moisture: 42, yieldTrend: 4.1, temp: 28 },
  { month: 'Oct', ndvi: 0.65, moisture: 35, yieldTrend: 3.9, temp: 26 },
  { month: 'Nov', ndvi: 0.58, moisture: 30, yieldTrend: 3.6, temp: 23 },
  { month: 'Dec', ndvi: 0.45, moisture: 26, yieldTrend: 3.0, temp: 20 },
];

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  preset,
  onNavigateTab,
  onRunDiagnostics,
  isLoadingAI,
}) => {
  const [activeMetric, setActiveMetric] = useState<'ndvi' | 'moisture' | 'yieldTrend'>('ndvi');
  const [timeRange, setTimeRange] = useState<string>('Month');
  const [tableSearch, setTableSearch] = useState<string>('');

  // 5 Top Metric Cards definitions matching the exact aesthetic
  const metricCards = [
    {
      id: 'crop-health',
      title: 'Crop Health Index',
      badge: '+4.8% Vigor',
      badgeType: 'positive',
      value: '94.2%',
      icon: TrendingUp,
      gradient: 'from-[#FF6B4A] to-[#FF8566]',
      shadow: 'shadow-[#FF6B4A]/25',
      tabTarget: 'crops' as DashboardTab,
    },
    {
      id: 'est-yield',
      title: 'Expected Yield',
      badge: '+12% District',
      badgeType: 'positive',
      value: '4.2 t/ha',
      icon: Sprout,
      gradient: 'from-[#0EA5E9] to-[#38BDF8]',
      shadow: 'shadow-[#0EA5E9]/25',
      tabTarget: 'crops' as DashboardTab,
    },
    {
      id: 'soil-health',
      title: 'Soil Health Score',
      badge: 'Balanced NPK',
      badgeType: 'neutral',
      value: `${preset.soilData?.healthScore || 78}/100`,
      icon: Droplets,
      gradient: 'from-[#10B981] to-[#34D399]',
      shadow: 'shadow-[#10B981]/25',
      tabTarget: 'soil' as DashboardTab,
    },
    {
      id: 'ndvi-vigor',
      title: 'Sentinel-2 NDVI',
      badge: 'High Canopy',
      badgeType: 'positive',
      value: `${preset.satelliteData?.ndvi || '0.74'}`,
      icon: Satellite,
      gradient: 'from-[#6366F1] to-[#818CF8]',
      shadow: 'shadow-[#6366F1]/25',
      tabTarget: 'satellite' as DashboardTab,
    },
    {
      id: 'water-depletion',
      title: 'Soil Moisture',
      badge: 'Target <35%',
      badgeType: 'neutral',
      value: `${preset.soilData?.moisturePercent || 38}%`,
      icon: CloudRain,
      gradient: 'from-[#F59E0B] to-[#FBBF24]',
      shadow: 'shadow-[#F59E0B]/25',
      tabTarget: 'weather' as DashboardTab,
    },
  ];

  // Recent Operations & Diagnostics Data
  const recentOperations = [
    {
      id: 'OP-104',
      parcel: 'North Parcel A (Paddy)',
      crop: preset.primaryCrop,
      date: 'Today, 10:30 AM',
      telemetry: 'NDVI 0.74 • Moist 38%',
      status: 'Optimal Vigor',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      action: 'Maintain AWD water table',
    },
    {
      id: 'OP-103',
      parcel: 'East Plot (Vegetables)',
      crop: 'Tomato (Utkal Kumari)',
      date: 'Yesterday',
      telemetry: 'Temp 28°C • RH 78%',
      status: 'Early Blight Scan',
      statusColor: 'bg-rose-50 text-rose-700 border-rose-200',
      action: 'Spray 5% NSKE / Chaach',
    },
    {
      id: 'OP-102',
      parcel: 'Central Bund Area',
      crop: 'Green Gram (Moong)',
      date: '24 Aug 2026',
      telemetry: 'Nitrogen Fixation Active',
      status: 'Soil Enriched',
      statusColor: 'bg-teal-50 text-teal-700 border-teal-200',
      action: 'Incorporate residue in 15d',
    },
    {
      id: 'OP-101',
      parcel: 'South Drainage Trench',
      crop: 'Standing Field Area',
      date: '22 Aug 2026',
      telemetry: 'Rainfall 38mm Expected',
      status: 'Weather Watch',
      statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
      action: 'Clear bund drainage inlets',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top 5 Metric Cards Row (Matching Reference Image) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {metricCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div
              key={card.id}
              onClick={() => onNavigateTab(card.tabTarget)}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center group"
            >
              {/* Circular Gradient Icon Badge */}
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-lg ${card.shadow} group-hover:scale-105 transition-transform mb-3`}
              >
                <IconComponent className="w-6 h-6" />
              </div>

              {/* Title & Badge */}
              <span className="text-xs font-bold text-slate-700 block">
                {card.title}
              </span>
              <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                {card.badge}
              </span>

              {/* Big Bold Metric */}
              <span className="text-2xl font-black text-slate-900 mt-2 block tracking-tight">
                {card.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid: Left 8 Columns + Right 4 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Chart + Table */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main Curved Spline Chart Card (Matching "Summary Sales" in image) */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                  Crop Health &amp; Telemetry Trends
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  {preset.district}, {preset.state} &bull; Sentinel-2 Spectral Biomass Index
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
                  <button
                    onClick={() => setActiveMetric('ndvi')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeMetric === 'ndvi' ? 'bg-white text-[#FF6B4A] shadow-sm font-bold' : 'hover:text-slate-900'
                    }`}
                  >
                    NDVI Vigor
                  </button>
                  <button
                    onClick={() => setActiveMetric('moisture')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeMetric === 'moisture' ? 'bg-white text-[#FF6B4A] shadow-sm font-bold' : 'hover:text-slate-900'
                    }`}
                  >
                    Moisture %
                  </button>
                  <button
                    onClick={() => setActiveMetric('yieldTrend')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeMetric === 'yieldTrend' ? 'bg-white text-[#FF6B4A] shadow-sm font-bold' : 'hover:text-slate-900'
                    }`}
                  >
                    Yield Index
                  </button>
                </div>

                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="Month">Month</option>
                  <option value="Season">Season</option>
                  <option value="Annual">Annual</option>
                </select>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-64 sm:h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={TELEMETRY_TREND_DATA} margin={{ top: 15, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="coralAreaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF6B4A" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#FF6B4A" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                    domain={[0, 'auto']}
                  />
                  <Tooltip
                    content={({ active, payload, label }: any) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-[#1E2640] text-white px-3 py-1.5 rounded-xl shadow-xl border border-[#2A3456] text-xs space-y-0.5">
                            <span className="text-[10px] text-slate-400 font-bold block uppercase">{label} Peak</span>
                            <span className="text-sm font-black text-[#FF6B4A]">
                              {activeMetric === 'ndvi'
                                ? `${payload[0].value} NDVI`
                                : activeMetric === 'moisture'
                                ? `${payload[0].value}% Moisture`
                                : `${payload[0].value} t/ha`}
                            </span>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey={activeMetric}
                    stroke="#FF6B4A"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#coralAreaGradient)"
                    dot={{ r: 4, fill: '#FF6B4A', strokeWidth: 2, stroke: '#FFFFFF' }}
                    activeDot={{ r: 7, fill: '#FF6B4A', stroke: '#FFFFFF', strokeWidth: 3 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Table Card (Matching "Last Order" in image) */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-900 text-base">
                  Recent Farm Operations &amp; AI Telemetry
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search parcels..."
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    className="bg-slate-50 text-slate-700 text-xs px-3 py-1.5 pl-8 rounded-xl border border-slate-200 focus:outline-none"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
                <button className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 flex items-center gap-1">
                  <Filter className="w-3 h-3 text-slate-500" />
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* Custom Styled Table with Navy Header Row */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#1E2640] text-slate-300 rounded-xl overflow-hidden">
                    <th className="py-3 px-4 rounded-l-xl font-bold">Field / Parcel</th>
                    <th className="py-3 px-3 font-bold">Crop &amp; Date</th>
                    <th className="py-3 px-3 font-bold">Sensor Readings</th>
                    <th className="py-3 px-3 font-bold">Status</th>
                    <th className="py-3 px-4 rounded-r-xl font-bold">AI Advisory</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentOperations.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-orange-100 text-[#FF6B4A] flex items-center justify-center font-bold text-xs shrink-0">
                            🌾
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">{row.parcel}</span>
                            <span className="text-[10px] text-slate-400">{row.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="font-semibold text-slate-800 block">{row.crop}</span>
                        <span className="text-[10px] text-slate-400">{row.date}</span>
                      </td>
                      <td className="py-3.5 px-3 font-mono text-slate-600 text-[11px]">
                        {row.telemetry}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${row.statusColor}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-700 text-[11px]">
                        {row.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Hero Coral Card + Upcoming Alerts + Sparkline Widget */}
        <div className="lg:col-span-4 space-y-6">
          {/* Hero Coral Gradient Card (Matching "$9.470 Active Balance" in image) */}
          <div className="bg-gradient-to-br from-[#FF6B4A] to-[#FF5330] rounded-3xl p-6 text-white shadow-xl shadow-[#FF6B4A]/25 space-y-5">
            <div>
              <span className="text-xs font-bold text-white/80 uppercase tracking-wider block">
                Farm Health &amp; Yield Index
              </span>
              <div className="text-3xl sm:text-4xl font-black mt-1 tracking-tight">
                94.8% <span className="text-sm font-semibold text-white/80">Optimal</span>
              </div>
            </div>

            {/* Sub-metrics with arrows */}
            <div className="space-y-2.5 pt-1 text-xs border-t border-white/20">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-white/90">
                  <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                  </span>
                  Expected Harvest
                </span>
                <span className="font-black text-white">4.2 t/ha</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-white/90">
                  <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowDownRight className="w-3.5 h-3.5 text-white" />
                  </span>
                  Soil Water Deficit
                </span>
                <span className="font-black text-white">-12.5 mm</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-white/90">
                  <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowDownRight className="w-3.5 h-3.5 text-white" />
                  </span>
                  Pathogen Disease Risk
                </span>
                <span className="font-black text-white">2.4% (Low)</span>
              </div>
            </div>

            {/* Action Button (Matching "Add Virtual Card" in image) */}
            <button
              onClick={() => onNavigateTab('crops')}
              className="w-full bg-white hover:bg-slate-50 text-[#FF5330] font-black py-3 px-4 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span>Run AI Crop Simulation</span>
              <ArrowRight className="w-4 h-4 text-[#FF5330]" />
            </button>
          </div>

          {/* Upcoming Operations Card (Matching "Upcoming Payments" in image) */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                Upcoming Operations
              </h4>
              <span className="text-[10px] font-bold text-[#FF6B4A] bg-orange-50 px-2 py-0.5 rounded-full">
                Live Radar
              </span>
            </div>

            <div className="space-y-3 text-xs">
              {/* Item 1 */}
              <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Split Nitrogen Top-dress</span>
                    <span className="text-[10px] text-slate-400">Tillering Stage (25 kg/ha)</span>
                  </div>
                </div>
                <span className="font-bold text-slate-700">Tomorrow</span>
              </div>

              {/* Item 2 */}
              <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Scout North Parcel Blast</span>
                    <span className="text-[10px] text-slate-400">Check Collar Lesions</span>
                  </div>
                </div>
                <span className="font-bold text-slate-700">In 2 Days</span>
              </div>

              {/* Item 3 */}
              <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Heavy Rain Protection</span>
                    <span className="text-[10px] text-slate-400">38mm Downpour Expected</span>
                  </div>
                </div>
                <span className="font-bold text-blue-600">Tuesday</span>
              </div>
            </div>

            <button
              onClick={() => onNavigateTab('weather')}
              className="text-[11px] font-bold text-slate-400 hover:text-[#FF6B4A] transition-colors block pt-1"
            >
              View Full Farm Schedule &bull; More ➔
            </button>
          </div>

          {/* Crop Stress Status Sparkline Widget (Matching "Expenses Status" in image) */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-slate-900 text-sm">
                Crop Stress Status
              </h4>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                On Track
              </span>
            </div>

            {/* Smooth Wavy Spline Line (matching Productly style) */}
            <div className="w-full h-12 flex items-center justify-center">
              <svg className="w-full h-10" viewBox="0 0 200 40" fill="none">
                <path
                  d="M0 25 C30 15, 50 35, 80 20 C110 5, 130 35, 160 15 C180 5, 195 20, 200 18"
                  stroke="#FF6B4A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="text-[11px] text-slate-500 leading-tight">
              Root-zone transpiration is optimal. No heat or moisture strain detected across parcel plots.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewDashboard;
