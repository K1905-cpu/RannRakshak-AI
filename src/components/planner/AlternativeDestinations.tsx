import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Check, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';

export const AlternativeDestinations: React.FC = () => {
  const { destinations, rerouteDestination, addToast } = useApp();
  const { t } = useLanguage();
  const [activeExplainId, setActiveExplainId] = useState<string | null>(null);

  const dhordo = destinations.find(d => d.id === 'dhordo');
  const alternatives = destinations.filter(d => ['hodka', 'nirona', 'khavda'].includes(d.id));

  return (
    <div className="p-6 rounded-3xl glass-panel border border-cyan-500/30 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xl font-bold text-white tracking-tight">
              Smart Alternative AI Destinations
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Dynamic load rebalancing: When primary hubs experience heavy crowding, AI suggests high-impact eco alternatives.
          </p>
        </div>

        {/* Dhordo Status Tag */}
        {dhordo && (
          <div className="px-3.5 py-1.5 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span>Dhordo Hub: {dhordo.currentTouristLoad}% Load (Critical)</span>
          </div>
        )}
      </div>

      {/* Alternative Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {alternatives.map(alt => (
          <div key={alt.id} className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4">
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  {alt.name.split(' ')[0]}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  {alt.currentTouristLoad}% Crowd
                </span>
              </div>

              <p className="text-xs text-slate-300 line-clamp-2">{alt.description}</p>

              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                <span className="text-slate-400">Eco Score:</span>
                <span className="font-bold text-emerald-400">{alt.ecoScore} / 100</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Community Benefit:</span>
                <span className="font-bold text-amber-400">{alt.communityBenefitScore} / 100</span>
              </div>
            </div>

            {/* Explainable AI Block */}
            {activeExplainId === alt.id && (
              <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-[11px] text-cyan-200 space-y-1.5 animate-in fade-in duration-200">
                <span className="font-bold text-cyan-300 uppercase tracking-wider block text-[9px]">
                  {t('whyAmISeeingThis')}
                </span>
                <ul className="list-disc list-inside space-y-1 opacity-95">
                  <li>Dhordo is operating at critical {dhordo?.currentTouristLoad}% carrying limit.</li>
                  <li>{alt.name} is operating at low {alt.currentTouristLoad}% visitor density.</li>
                  <li>Sustains local handicraft families with 95+ community impact rating.</li>
                  <li>Improves overall trip Eco Score from 62 to 91+.</li>
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => rerouteDestination('dhordo', alt.id)}
                className="py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs hover:brightness-110 flex items-center justify-center gap-1 shadow-md"
              >
                <span>{t('switchRoute')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setActiveExplainId(activeExplainId === alt.id ? null : alt.id)}
                className="py-2 px-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs border border-slate-700 flex items-center justify-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                <span>WHY THIS?</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
