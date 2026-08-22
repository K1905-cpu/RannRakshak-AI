import React from 'react';
import { ShieldAlert, CheckCircle2, TrendingDown, ArrowRight, Sparkles, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const BeforeAfterComparison: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800 space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white tracking-tight uppercase">{t('beforeAfterTitle')}</h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
              {t('simulatedDemoTag')}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{t('beforeAfterSubtitle')}</p>
        </div>
      </div>

      {/* Side by Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* WITHOUT AI Card */}
        <div className="p-6 rounded-3xl bg-rose-950/30 border border-rose-500/40 space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-rose-500/30 pb-3">
            <div className="flex items-center gap-2 text-rose-300 font-bold text-base">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <span>{t('withoutAiTitle')}</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-black bg-rose-500/20 text-rose-300 border border-rose-500/40">
              HIGH RISK
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('touristPressureLabel')} (Dhordo)</span>
              <span className="font-black text-rose-400 text-sm">94% (Overcrowded)</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('ecoRiskLabel')}</span>
              <span className="font-bold text-rose-400">CRITICAL / HIGH</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('waterStressLabel')}</span>
              <span className="font-bold text-amber-400">61% (Severe)</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('communityBenefitLabel')}</span>
              <span className="font-bold text-slate-400">LOW (18% Local Direct)</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('ecoScoreLabel')}</span>
              <span className="font-black text-rose-400 text-base">58 / 100</span>
            </div>
          </div>
        </div>

        {/* WITH RANNRAKSHAK AI Card */}
        <div className="p-6 rounded-3xl bg-emerald-950/30 border border-emerald-500/40 space-y-4 relative overflow-hidden glow-cyan">
          <div className="flex items-center justify-between border-b border-emerald-500/30 pb-3">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-base">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span>{t('withAiTitle')}</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              SUSTAINABLE
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('touristPressureLabel')} (Dhordo)</span>
              <span className="font-black text-emerald-400 text-sm">76% (Balanced)</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('ecoRiskLabel')}</span>
              <span className="font-bold text-amber-300">MODERATE / LOW</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('waterStressLabel')}</span>
              <span className="font-bold text-emerald-400">38% (Optimized)</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('communityBenefitLabel')}</span>
              <span className="font-bold text-cyan-300">HIGH (84% Local Direct)</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-400 font-medium">{t('ecoScoreLabel')}</span>
              <span className="font-black text-cyan-400 text-base">89 / 100</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
