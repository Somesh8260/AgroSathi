'use client';

import React, { useState, useEffect } from 'react';
import {
  Building2,
  Users,
  Send,
  AlertTriangle,
  CheckCircle2,
  Sprout,
  Droplets,
  Radio,
  Clock,
  Megaphone,
  HelpCircle,
  MessageSquare,
  RefreshCw,
  UserCheck,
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
  const [stats, setStats] = useState<any>({
    activeFarmers: 142850,
    monitoredAcres: 357125,
    alertsBroadcasted: 0,
    pendingInquiries: 0,
    digitalCoveragePercent: 91,
    avgSoilHealthScore: 68,
  });

  const [broadcastTitle, setBroadcastTitle] = useState<string>('Heavy Rainfall & Bund Waterlog Alert');
  const [broadcastCategory, setBroadcastCategory] = useState<string>('weather_alert');
  const [broadcastMessage, setBroadcastMessage] = useState<string>(
    `[IMD Alert - ${preset.district} District]: Heavy rainfall (35-50mm) forecasted for next 48 hours. Postpone top-dress urea broadcasting and open bund drainage outlets.`
  );
  const [targetBlock, setTargetBlock] = useState<string>(`All Blocks (${preset.district} District)`);
  const [isBroadcasting, setIsBroadcasting] = useState<boolean>(false);
  const [broadcastSent, setBroadcastSent] = useState<boolean>(false);

  const [pastAlerts, setPastAlerts] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'broadcast' | 'inquiries' | 'farmers'>('broadcast');

  // Response form state for resolving farmer inquiries
  const [replyingInquiryId, setReplyingInquiryId] = useState<string | null>(null);
  const [officerReplyText, setOfficerReplyText] = useState<string>('');
  const [isSubmittingReply, setIsSubmittingReply] = useState<boolean>(false);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch live district stats
      const statsRes = await fetch(`/api/officer/stats?district=${encodeURIComponent(preset.district)}`);
      const statsData = await statsRes.json();
      if (statsData.success && statsData.stats) {
        setStats(statsData.stats);
      }

      // 2. Fetch past alert broadcasts
      const alertsRes = await fetch(`/api/officer/alerts?district=${encodeURIComponent(preset.district)}`);
      const alertsData = await alertsRes.json();
      if (alertsData.success && alertsData.alerts) {
        setPastAlerts(alertsData.alerts);
      }

      // 3. Fetch farmer inquiries
      const inquiriesRes = await fetch(`/api/officer/inquiries?district=${encodeURIComponent(preset.district)}`);
      const inquiriesData = await inquiriesRes.json();
      if (inquiriesData.success && inquiriesData.inquiries) {
        setInquiries(inquiriesData.inquiries);
      }
    } catch (err) {
      console.error('[OfficerDashboardView Fetch Error]', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [preset.district]);

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;

    setIsBroadcasting(true);
    try {
      const res = await fetch('/api/officer/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: broadcastTitle,
          message: broadcastMessage,
          category: broadcastCategory,
          state: preset.state,
          district: preset.district,
          targetBlocks: [targetBlock],
          officerEmail: 'dao.cuttack@odisha.gov.in',
          officerName: 'District Agriculture Officer',
        }),
      });

      const data = await res.json();
      if (data.success) {
        setBroadcastSent(true);
        setTimeout(() => setBroadcastSent(false), 4000);
        fetchDashboardData();
      }
    } catch (err) {
      console.error('[Broadcast Error]', err);
    } finally {
      setIsBroadcasting(false);
    }
  };

  const handleResolveInquiry = async (inquiryId: string) => {
    if (!officerReplyText.trim()) return;
    setIsSubmittingReply(true);
    try {
      const res = await fetch('/api/officer/inquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryId,
          officerId: 'KVK-ODI-2026-042',
          officerName: 'Block Agriculture Specialist',
          response: officerReplyText,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setReplyingInquiryId(null);
        setOfficerReplyText('');
        fetchDashboardData();
      }
    } catch (err) {
      console.error('[Resolve Inquiry Error]', err);
    } finally {
      setIsSubmittingReply(false);
    }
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
            Monitoring registered smallholders across {preset.district} administrative blocks
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchDashboardData}
            disabled={loading}
            className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Telemetry
          </button>
          <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            MongoDB Sync Active
          </span>
        </div>
      </div>

      {/* District KPI Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase text-stone-400 block flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-emerald-600" /> Active Farmers
          </span>
          <div className="text-2xl font-black text-stone-900">
            {stats.activeFarmers.toLocaleString()}
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold block">
            {stats.digitalCoveragePercent}% Covered via Digital Advisory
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
            <Megaphone className="w-3.5 h-3.5 text-teal-600" /> Alerts Broadcasted
          </span>
          <div className="text-2xl font-black text-stone-900">{stats.alertsBroadcasted}</div>
          <span className="text-[11px] text-stone-500 font-semibold block">
            Multi-Channel SMS & Voice
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase text-stone-400 block flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" /> Pending Farmer Inquiries
          </span>
          <div className="text-2xl font-black text-blue-900">{stats.pendingInquiries}</div>
          <span className="text-[11px] text-blue-700 font-semibold block">
            KVK Leaf Diagnostic Queue
          </span>
        </div>
      </div>

      {/* Console Sub-Tab Selector */}
      <div className="flex border-b border-stone-200 gap-4 text-xs font-bold">
        <button
          onClick={() => setActiveSubTab('broadcast')}
          className={`pb-2.5 flex items-center gap-1.5 border-b-2 transition-all ${
            activeSubTab === 'broadcast'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Broadcast Advisory ({pastAlerts.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('inquiries')}
          className={`pb-2.5 flex items-center gap-1.5 border-b-2 transition-all ${
            activeSubTab === 'inquiries'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Farmer Leaf Inquiries ({inquiries.length})</span>
          {stats.pendingInquiries > 0 && (
            <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-extrabold">
              {stats.pendingInquiries}
            </span>
          )}
        </button>
      </div>

      {/* Sub-Tab 1: Broadcast Advisory */}
      {activeSubTab === 'broadcast' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-emerald-700" />
              <div>
                <h3 className="text-base font-bold text-stone-900">
                  Automated Farmer Advisory Broadcast (SMS / WhatsApp / IVR Voice)
                </h3>
                <p className="text-xs text-stone-500">
                  Push verified emergency advisories directly to registered farmer feature-phones in {preset.district}
                </p>
              </div>
            </div>

            {broadcastSent ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-4 rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>
                  Broadcast successfully queued and saved to MongoDB for dispatch to registered farmers in {targetBlock}!
                </span>
              </div>
            ) : (
              <form onSubmit={handleBroadcast} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Alert Headline / Title:</label>
                    <input
                      type="text"
                      value={broadcastTitle}
                      onChange={(e) => setBroadcastTitle(e.target.value)}
                      placeholder="e.g. Rice Blast Outbreak Warning"
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-semibold text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Advisory Category:</label>
                    <select
                      value={broadcastCategory}
                      onChange={(e) => setBroadcastCategory(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-semibold text-stone-900"
                    >
                      <option value="weather_alert">Weather Alert (Rainfall / Heatwave)</option>
                      <option value="disease_outbreak">Pest & Disease Outbreak Alert</option>
                      <option value="fertilizer_guideline">Fertilizer & Soil Nutrient Advisory</option>
                      <option value="general_advisory">General Agronomic Scheme Update</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Target Cluster / Block:</label>
                    <select
                      value={targetBlock}
                      onChange={(e) => setTargetBlock(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 font-semibold text-stone-900"
                    >
                      <option value={`All Blocks (${preset.district} District)`}>All Blocks ({preset.district} District)</option>
                      <option value="Banki Block (Low-Lying Flood Zone)">Banki Block (Low-Lying Flood Zone)</option>
                      <option value="Athagarh Block (Upland Rainfed)">Athagarh Block (Upland Rainfed)</option>
                      <option value="Salepur Block (Intensive Paddy)">Salepur Block (Intensive Paddy)</option>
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
                    <span>{isBroadcasting ? 'Saving & Dispatching Multi-Channel Blast...' : 'Send Broadcast to Farmers'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Past Broadcast History */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-stone-500" /> Past Advisory Broadcasts in {preset.district}
            </h3>

            {pastAlerts.length === 0 ? (
              <p className="text-xs text-stone-400 italic py-2">No past alerts broadcasted yet in this district.</p>
            ) : (
              <div className="space-y-2">
                {pastAlerts.map((alert) => (
                  <div key={alert._id} className="p-3 bg-stone-50 border border-stone-200 rounded-xl text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-stone-900">{alert.title}</span>
                      <span className="text-[10px] text-stone-400">{new Date(alert.createdAt).toLocaleString()}</span>
                    </div>
                    <p className="text-stone-700">{alert.message}</p>
                    <div className="flex gap-2 text-[10px] text-emerald-800 font-semibold pt-1">
                      <span>Category: {alert.category}</span>
                      <span>•</span>
                      <span>Target: {alert.targetBlocks?.join(', ') || 'All Blocks'}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sub-Tab 2: Farmer Leaf Inquiries */}
      {activeSubTab === 'inquiries' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-700" />
                Farmer Disease Diagnostic Requests & KVK Inquiries
              </h3>
              <p className="text-xs text-stone-500">
                Review and respond to farmers seeking crop pathology diagnosis in {preset.district}
              </p>
            </div>
          </div>

          {inquiries.length === 0 ? (
            <div className="p-6 text-center text-xs text-stone-500 bg-stone-50 rounded-xl border border-stone-200">
              <p className="font-semibold">No farmer inquiries submitted yet in {preset.district} district.</p>
              <p className="text-stone-400 mt-1">Farmers can submit questions and leaf photo scans directly from their dashboard.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {inquiries.map((inquiry) => (
                <div
                  key={inquiry._id}
                  className={`p-4 rounded-xl border text-xs space-y-2 transition-all ${
                    inquiry.status === 'pending'
                      ? 'border-amber-300 bg-amber-50/50'
                      : 'border-emerald-200 bg-emerald-50/30'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-stone-900 text-sm">{inquiry.subject}</span>
                      <div className="text-stone-500 text-[11px] mt-0.5">
                        Submitted by <span className="font-semibold text-stone-800">{inquiry.farmerName}</span> ({inquiry.farmerEmail}) • Crop: <span className="font-semibold text-emerald-800">{inquiry.cropName}</span>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        inquiry.status === 'pending'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      }`}
                    >
                      {inquiry.status === 'pending' ? 'Pending KVK Review' : 'Resolved'}
                    </span>
                  </div>

                  <p className="text-stone-800 font-medium leading-relaxed bg-white/80 p-2.5 rounded-lg border border-stone-200">
                    "{inquiry.description}"
                  </p>

                  {inquiry.imageUrl && (
                    <div className="mt-2">
                      <img
                        src={inquiry.imageUrl}
                        alt="Leaf Scan Sample"
                        className="w-32 h-24 object-cover rounded-lg border border-stone-300"
                      />
                    </div>
                  )}

                  {inquiry.officerResponse ? (
                    <div className="mt-2 p-3 bg-emerald-100/60 border border-emerald-300 rounded-lg space-y-1">
                      <span className="font-bold text-emerald-950 block flex items-center gap-1 text-[11px]">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-700" /> KVK Officer Recommendation ({inquiry.respondedByOfficerName}):
                      </span>
                      <p className="text-stone-900 font-medium">{inquiry.officerResponse}</p>
                    </div>
                  ) : (
                    <div>
                      {replyingInquiryId === inquiry._id ? (
                        <div className="mt-2 space-y-2 bg-white p-3 rounded-lg border border-stone-300">
                          <textarea
                            rows={2}
                            value={officerReplyText}
                            onChange={(e) => setOfficerReplyText(e.target.value)}
                            placeholder="Write official KVK diagnostic recommendation & treatment advisory..."
                            className="w-full text-xs p-2 border border-stone-300 rounded-lg text-stone-900 font-medium"
                          />
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => setReplyingInquiryId(null)}
                              className="px-3 py-1 text-stone-600 font-semibold hover:bg-stone-100 rounded-lg"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleResolveInquiry(inquiry._id)}
                              disabled={isSubmittingReply}
                              className="px-4 py-1.5 bg-emerald-800 text-white font-bold rounded-lg hover:bg-emerald-900"
                            >
                              {isSubmittingReply ? 'Submitting Response...' : 'Send KVK Recommendation'}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setReplyingInquiryId(inquiry._id);
                            setOfficerReplyText('');
                          }}
                          className="mt-1 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg text-[11px] flex items-center gap-1"
                        >
                          <Send className="w-3 h-3" /> Reply & Resolve Request
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
