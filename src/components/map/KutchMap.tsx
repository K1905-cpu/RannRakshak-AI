import React, { useState } from 'react';
import { Destination } from '../../types';
import { useApp } from '../../context/AppContext';
import { MapPin, AlertTriangle, ShieldCheck, ArrowRight, Zap, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const KutchMap: React.FC = () => {
  const { destinations, selectedDestination, setSelectedDestination, rerouteDestination } = useApp();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'all' | 'high' | 'low'>('all');

  const filteredDestinations = destinations.filter(d => {
    if (activeTab === 'high') return d.currentTouristLoad >= 75;
    if (activeTab === 'low') return d.currentTouristLoad < 60;
    return true;
  });

  return (
    <div className="relative w-full rounded-3xl glass-panel border border-slate-800 p-6 shadow-2xl space-y-6">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xl font-bold text-white tracking-tight">
              Interactive Rann of Kutch Capacity Map
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time tourist load distribution, ecological risk indicators & AI reroute hubs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'all' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Spots ({destinations.length})
          </button>
          <button
            onClick={() => setActiveTab('high')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'high' ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            High Pressure
          </button>
          <button
            onClick={() => setActiveTab('low')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'low' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            AI Alternatives
          </button>
        </div>
      </div>

      {/* SVG Stylized Map Canvas */}
      <div className="relative w-full h-[420px] md:h-[500px] rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/30 overflow-hidden border border-slate-800/90 kutch-grid-pattern">
        
        {/* Decorative Map Contour Features */}
        <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Great Rann Salt Marsh Contour */}
          <path d="M 10 20 Q 35 10 65 15 T 90 30 Q 80 50 50 45 T 10 20 Z" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(0, 242, 254, 0.15)" strokeWidth="0.5" />
          {/* Gulf of Kutch Coast Line */}
          <path d="M 0 85 Q 30 75 60 88 T 100 80" fill="none" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" strokeDasharray="2 2" />
          {/* Connecting AI Flow Lines */}
          <path d="M 55 38 L 58 44 M 55 38 L 38 55 M 55 38 L 52 28" stroke="#00F2FE" strokeWidth="0.6" strokeDasharray="1 1" className="animate-pulse" />
        </svg>

        {/* Legend Overlay */}
        <div className="absolute top-4 left-4 z-10 p-3 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800 text-[11px] space-y-1.5 hidden sm:block">
          <div className="font-bold text-white text-xs mb-1">Status Legend</div>
          <div className="flex items-center gap-2 text-rose-400">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <span>Critical Pressure (&gt;85%)</span>
          </div>
          <div className="flex items-center gap-2 text-amber-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Moderate Load (60-85%)</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 glow-cyan" />
            <span>AI Eco Hub (&lt;60%)</span>
          </div>
        </div>

        {/* Destination Pin Markers */}
        {filteredDestinations.map(dest => {
          const isHighRisk = dest.currentTouristLoad >= 80;
          const isSelected = selectedDestination?.id === dest.id;

          let ringColor = 'border-emerald-400 text-emerald-300 bg-emerald-950/80';
          if (dest.currentTouristLoad >= 85) {
            ringColor = 'border-rose-500 text-rose-300 bg-rose-950/90 animate-pulse';
          } else if (dest.currentTouristLoad >= 65) {
            ringColor = 'border-amber-500 text-amber-300 bg-amber-950/80';
          }

          return (
            <div
              key={dest.id}
              style={{ left: `${dest.coordinates.x}%`, top: `${dest.coordinates.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer"
              onClick={() => setSelectedDestination(dest)}
            >
              {/* Pulse Ring */}
              <div className={`w-8 h-8 rounded-full border-2 ${ringColor} flex items-center justify-center transition-all group-hover:scale-125 shadow-lg`}>
                <MapPin className="w-4 h-4" />
              </div>

              {/* Pin Label */}
              <div className="absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-950/95 border border-slate-800 text-[11px] font-bold text-white shadow-xl opacity-90 group-hover:opacity-100 flex items-center gap-1.5">
                <span>{dest.name.split(' ')[0]}</span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] ${isHighRisk ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                  {dest.currentTouristLoad}%
                </span>
              </div>
            </div>
          );
        })}

      </div>

      {/* Selected Destination Details Drawer/Modal */}
      {selectedDestination && (
        <div className="p-5 rounded-2xl bg-slate-900/95 border border-cyan-500/30 space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-white">{selectedDestination.name}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  {selectedDestination.category}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">{selectedDestination.description}</p>
            </div>
            <button
              onClick={() => setSelectedDestination(null)}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Tourist Load</span>
              <div className="text-lg font-black text-white mt-0.5 flex items-center justify-between">
                <span>{selectedDestination.currentTouristLoad}%</span>
                <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                  selectedDestination.currentTouristLoad >= 80 ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'
                }`}>
                  {selectedDestination.riskLevel}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Eco Score</span>
              <div className="text-lg font-black text-emerald-400 mt-0.5">
                {selectedDestination.ecoScore} / 100
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Community Score</span>
              <div className="text-lg font-black text-amber-400 mt-0.5">
                {selectedDestination.communityBenefitScore} / 100
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Visitor Count</span>
              <div className="text-lg font-black text-white mt-0.5">
                {selectedDestination.currentCount.toLocaleString()} / {selectedDestination.capacity.toLocaleString()}
              </div>
            </div>
          </div>

          {/* AI Recommendation Banner */}
          <div className="p-3.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-xs text-cyan-200 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-cyan-300 uppercase tracking-wider block">AI Recommendation</span>
              <p>{selectedDestination.aiRecommendation}</p>
            </div>
          </div>

          {/* Actions */}
          {selectedDestination.currentTouristLoad >= 80 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <div className="text-xs text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>High overcrowd pressure detected. Reroute to Hodka Village (42% load)?</span>
              </div>
              <button
                onClick={() => rerouteDestination(selectedDestination.id, 'hodka')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs hover:brightness-110 flex items-center gap-1.5 shadow-lg"
              >
                <span>{t('switchRoute')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
