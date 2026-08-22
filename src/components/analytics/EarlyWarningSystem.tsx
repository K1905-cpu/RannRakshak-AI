import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, Clock, CheckCircle2, Play, HelpCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { SoundManager } from '../../utils/soundEffects';

export const EarlyWarningSystem: React.FC = () => {
  const { t } = useLanguage();
  const { addToast } = useApp();

  const [activeTimeline, setActiveTimeline] = useState<'NOW' | '+6H' | '+12H' | '+24H'>('NOW');
  const [appliedPlan, setAppliedPlan] = useState<boolean>(false);

  const handleApplyPlan = () => {
    setAppliedPlan(true);
    SoundManager.playSuccessTone();
    addToast('AI Action Plan Applied! 🛡️', 'Redistribution orders issued to Banni eco-hubs. Visitor inflow redirected to Hodka & Nirona.', 'success');
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 glow-amber">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-tight uppercase">{t('earlyWarningTitle')}</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-950 text-amber-300 border border-amber-500/40">
                PREDICTIVE ALERTS
              </span>
            </div>
            <p className="text-xs text-slate-400">{t('earlyWarningSubtitle')}</p>
          </div>
        </div>

        {/* Timeline Selector Chips */}
        <div className="flex items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800">
          {(['NOW', '+6H', '+12H', '+24H'] as const).map(time => (
            <button
              key={time}
              onClick={() => setActiveTimeline(time)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                activeTimeline === time
                  ? 'bg-cyan-500 text-slate-950 glow-cyan'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Warnings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Critical Card */}
        <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded border border-rose-500/40">
              🔴 {t('criticalRisk')}
            </span>
            <span className="text-xs font-bold text-rose-400">Dhordo Hub</span>
          </div>
          <h4 className="text-sm font-bold text-white">Tourist Load Exceeding 94%</h4>
          <p className="text-[11px] text-slate-300">Salt crust degradation risk & parking congestion peak expected at 17:30.</p>
        </div>

        {/* Warning Card */}
        <div className="p-5 rounded-2xl bg-amber-950/40 border border-amber-500/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/40">
              🟠 {t('warningRisk')}
            </span>
            <span className="text-xs font-bold text-amber-400">Banni Zone</span>
          </div>
          <h4 className="text-sm font-bold text-white">Water Stress Rising (61%)</h4>
          <p className="text-[11px] text-slate-300">Aquifer depletion forecast during peak evening homestay occupancy.</p>
        </div>

        {/* Watch Card */}
        <div className="p-5 rounded-2xl bg-amber-900/20 border border-amber-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded border border-amber-500/20">
              🟡 {t('watchRisk')}
            </span>
            <span className="text-xs font-bold text-amber-300">Khavda Cluster</span>
          </div>
          <h4 className="text-sm font-bold text-white">Solid Waste Threshold</h4>
          <p className="text-[11px] text-slate-300">Plastic accumulation index approaching 70% threshold limit.</p>
        </div>

        {/* Stable Card */}
        <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/40">
              🟢 {t('stableRisk')}
            </span>
            <span className="text-xs font-bold text-emerald-400">Nirona Village</span>
          </div>
          <h4 className="text-sm font-bold text-white">Capacity Optimal (29%)</h4>
          <p className="text-[11px] text-slate-300">Rogan Art workshops ready to receive redirected cultural tourists.</p>
        </div>

      </div>

      {/* Recommended Action Bar */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
          <div className="text-xs text-slate-200">
            <span className="font-bold text-white block">AI Action Recommendation:</span>
            Issue dynamic rerouting alerts to incoming tour buses at Bhuj checkpoint, advising diversion to Hodka & Nirona.
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleApplyPlan}
            disabled={appliedPlan}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
              appliedPlan
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                : 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 hover:brightness-110 glow-cyan'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{appliedPlan ? 'PLAN APPLIED' : t('applyAiPlanBtn')}</span>
          </button>
        </div>
      </div>

    </div>
  );
};
