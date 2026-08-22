import React, { useState } from 'react';
import { 
  Users, ShieldAlert, Droplets, AlertTriangle, TrendingUp, 
  Calendar, Filter, Sparkles, MapPin, RefreshCw, Bot, Info 
} from 'lucide-react';
import { KPICard } from '../components/dashboard/KPICard';
import { TouristFlowChart } from '../components/dashboard/TouristFlowChart';
import { KutchMap } from '../components/map/KutchMap';
import { WhatIfSimulator } from '../components/analytics/WhatIfSimulator';
import { BeforeAfterComparison } from '../components/analytics/BeforeAfterComparison';
import { SustainabilityOptimizer } from '../components/analytics/SustainabilityOptimizer';
import { EarlyWarningSystem } from '../components/analytics/EarlyWarningSystem';
import { LiveAgentWorkflow } from '../components/agents/LiveAgentWorkflow';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';

export const Dashboard: React.FC = () => {
  const { destinations, isSimulatingLive, setIsSimulatingLive } = useApp();
  const { t } = useLanguage();
  const [filterPeriod, setFilterPeriod] = useState<'today' | 'tomorrow' | 'peak' | '7days'>('today');

  const dhordo = destinations.find(d => d.id === 'dhordo');
  const highPressureCount = destinations.filter(d => d.currentTouristLoad >= 75).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Product Vision Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/80 border border-cyan-500/40 shadow-2xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-xs uppercase tracking-widest">
            <Sparkles className="w-4 h-4" /> {t('visionTitle')}
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-950 text-emerald-300 border border-emerald-500/40">
            🟢 AI SYSTEM ACTIVE
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          {t('visionHeadline')}
        </h2>

        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          {t('visionDescription')}
        </p>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <h1 className="text-3xl font-black text-white tracking-tight uppercase">
              {t('commandCenterTitle')}
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('commandCenterSubtitle')}
          </p>
        </div>

        {/* Filter Period Buttons */}
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs">
          {(['today', 'tomorrow', 'peak', '7days'] as const).map(period => (
            <button
              key={period}
              onClick={() => setFilterPeriod(period)}
              className={`px-3 py-1.5 rounded-xl font-bold capitalize transition-all ${
                filterPeriod === period
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {period === '7days' ? t('filter7Days') : period === 'peak' ? t('filterPeak') : period === 'tomorrow' ? t('filterTomorrow') : t('filterToday')}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title={t('currentTouristLoad')}
          value={`${dhordo ? dhordo.currentTouristLoad : 78}%`}
          subtitle="Peak capacity threshold: 85%"
          icon={Users}
          color="rose"
          trend="+12% vs yesterday"
          badge="Live Feed"
        />

        <KPICard
          title={t('ecologicalCapacity')}
          value="64%"
          subtitle="Overall regional health index"
          icon={ShieldAlert}
          color="emerald"
          trend="Healthy"
          badge="Capacity Index"
        />

        <KPICard
          title={t('waterStress')}
          value="42%"
          subtitle="Desert aquifer pressure"
          icon={Droplets}
          color="amber"
          trend="Moderate"
          badge="WaterWise"
        />

        <KPICard
          title={t('ecoZoneRisk')}
          value={`${highPressureCount} Zones`}
          subtitle="White Rann & Kala Dungar"
          icon={AlertTriangle}
          color="cyan"
          trend="Throttling Active"
          badge="Alert Status"
        />
      </div>

      {/* Interactive Kutch Map */}
      <KutchMap />

      {/* What-If Tourism Simulator */}
      <WhatIfSimulator />

      {/* Before vs AI-Managed Tourism Comparison */}
      <BeforeAfterComparison />

      {/* Multi-Objective Sustainability Optimizer */}
      <SustainabilityOptimizer />

      {/* Early Warning Center */}
      <EarlyWarningSystem />

      {/* Live Agent Workflow & Activity Log Stream */}
      <LiveAgentWorkflow />

      {/* Main Charts & Risk Watch Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Recharts Tourist Flow Curve */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                {t('hourlyTouristArrivals')}
              </h3>
              <p className="text-xs text-slate-400">Peak visitor influx curve mapped against 5,000 max carrying capacity threshold.</p>
            </div>
            <button
              onClick={() => setIsSimulatingLive(!isSimulatingLive)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400"
              title="Refresh Simulation Data"
            >
              <RefreshCw className={`w-4 h-4 ${isSimulatingLive ? 'animate-spin text-cyan-400' : ''}`} />
            </button>
          </div>

          <TouristFlowChart />
        </div>

        {/* Right 1 Col: Live Destination Risk Watch */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <MapPin className="w-5 h-5 text-amber-400" />
            {t('destinationRiskWatch')}
          </h3>

          <div className="space-y-3">
            {destinations.map(d => (
              <div key={d.id} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white text-xs">{d.name.split(' ')[0]}</span>
                  <div className="text-[10px] text-slate-400">{d.currentCount.toLocaleString()} / {d.capacity.toLocaleString()} visitors</div>
                </div>

                <div className="text-right">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                    d.currentTouristLoad >= 80
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : d.currentTouristLoad >= 60
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}>
                    {d.currentTouristLoad}% ({d.riskLevel})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Responsible AI Panel */}
      <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-3 text-xs text-slate-400">
        <div className="flex items-center gap-2 font-bold text-white text-sm">
          <Info className="w-4 h-4 text-cyan-400" />
          <span>{t('responsibleAiTitle')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-1">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Data Source</span>
            <span className="text-slate-200 font-bold">{t('demoDataNotice')}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">AI Architecture</span>
            <span className="text-slate-200 font-bold">{t('deterministicNotice')}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Human Oversight</span>
            <span className="text-slate-200 font-bold">{t('humanOversightNotice')}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Official Statistics</span>
            <span className="text-slate-200 font-bold">{t('nonGovernmentalNotice')}</span>
          </div>
        </div>
      </div>

    </div>
  );
};
