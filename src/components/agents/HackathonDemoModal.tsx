import React from 'react';
import { Play, RotateCcw, CheckCircle2, Sparkles, ShieldAlert, ArrowRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';

export const HackathonDemoModal: React.FC = () => {
  const { isDemoRunning, demoStage, startHackathonDemo } = useApp();
  const { t } = useLanguage();

  if (demoStage === 0 && !isDemoRunning) return null;

  const stages = [
    { num: 1, title: 'Dhordo Capacity Spike', desc: 'Tourist Load Forecast Agent detects critical 94% visitor overload at White Rann hub.' },
    { num: 2, title: 'Carrying Capacity Alert', desc: 'Ecological Capacity Agent flags salt crust vulnerability & 88% water stress limit.' },
    { num: 3, title: 'Smart Route Rebalance', desc: 'Sustainable Itinerary Agent automatically redirects tourist traffic to Hodka & Nirona.' },
    { num: 4, title: 'Community Linkage', desc: 'Local Community Agent embeds Rogan Art & Mud-Mirror handicraft workshops into trip.' },
    { num: 5, title: 'Impact Calculation', desc: 'Impact Dashboard Agent verifies 18% pressure reduction and Eco Score jump from 62 to 91.' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/40 shadow-2xl space-y-6 relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 glow-cyan">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">{t('hackathonDemoTitle')}</h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {t('demoMetricsLabel')}
                </span>
              </div>
              <p className="text-xs text-slate-400">{t('hackathonDemoSubtitle')}</p>
            </div>
          </div>
        </div>

        {/* Stages Walkthrough List */}
        <div className="space-y-3">
          {stages.map(stg => {
            const isPassed = demoStage > stg.num;
            const isCurrent = demoStage === stg.num;

            return (
              <div
                key={stg.num}
                className={`p-3.5 rounded-2xl border transition-all flex items-start gap-3.5 ${
                  isCurrent
                    ? 'bg-cyan-950/90 border-cyan-400 text-cyan-200 glow-cyan scale-102'
                    : isPassed
                    ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                    : 'bg-slate-950/40 border-slate-900 opacity-40 text-slate-500'
                }`}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                  isPassed
                    ? 'bg-emerald-500 text-slate-950'
                    : isCurrent
                    ? 'bg-cyan-400 text-slate-950 animate-bounce'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {isPassed ? <CheckCircle2 className="w-4 h-4" /> : stg.num}
                </div>

                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-white">{stg.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{stg.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Demo Stage 5/6 Final Success Report */}
        {demoStage >= 5 && (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 space-y-3 text-emerald-200 animate-in fade-in duration-300">
            <div className="flex items-center gap-2 font-bold text-sm text-emerald-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>{t('demoSuccessTitle')}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t('touristPressureReduction')}</span>
                <span className="text-xl font-black text-emerald-400">↓ 18%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t('ecoScoreImprovement')}</span>
                <span className="text-xl font-black text-cyan-400">62 → 91</span>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            onClick={startHackathonDemo}
            disabled={isDemoRunning}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 border border-slate-700"
          >
            <RotateCcw className="w-4 h-4 text-cyan-400" />
            <span>{t('replayDemoBtn')}</span>
          </button>

          {!isDemoRunning && (
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:brightness-110"
            >
              {t('doneCloseBtn')}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
