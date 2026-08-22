import React from 'react';
import { Users, Sparkles, Plus, Check, Award, Heart, DollarSign } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { INITIAL_ARTISANS } from '../data/artisans';
import { LocalCommunityAgent } from '../agents/LocalCommunityAgent';

export const Communities: React.FC = () => {
  const { artisans, addArtisanToItinerary, activePlan } = useApp();
  const { t } = useLanguage();

  const impactSummary = LocalCommunityAgent.calculateImpact(artisans, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2">
          <Users className="w-6 h-6 text-cyan-400" />
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">
            {t('communitiesTitle')}
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {t('communitiesSubtitle')}
        </p>
      </div>

      {/* Community Impact Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">{t('directArtisanRevenue')}</span>
          <div className="text-3xl font-black text-emerald-400">₹{impactSummary.totalRevenueGeneratedINR.toLocaleString()}</div>
          <span className="text-[11px] text-slate-400">100% farm & workshop direct</span>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">{t('familiesSupported')}</span>
          <div className="text-3xl font-black text-amber-400">{impactSummary.artisanFamiliesSupported}+</div>
          <span className="text-[11px] text-slate-400">Pastoral & artisan households</span>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">{t('craftsPreserved')}</span>
          <div className="text-3xl font-black text-cyan-400">{impactSummary.craftsPreservedCount} Master Crafts</div>
          <span className="text-[11px] text-slate-400">Rogan, Ajrakh, Copper Bells...</span>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase">{t('womenEmpowerment')}</span>
          <div className="text-3xl font-black text-rose-400">{impactSummary.womenEmpowermentPercent}%</div>
          <span className="text-[11px] text-slate-400">Mutwa & Pakko embroidery</span>
        </div>
      </div>

      {/* Artisan Workshop Cards Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          {t('artisanWorkshopsTitle')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {artisans.map(art => {
            const isAlreadyAdded = activePlan?.items.some(item => item.artisanId === art.id);

            return (
              <div key={art.id} className="p-6 rounded-3xl glass-panel glass-panel-hover border border-slate-800 flex flex-col justify-between space-y-4">
                
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                        {art.badge}
                      </span>
                      <h4 className="text-base font-bold text-white mt-1.5">{art.name}</h4>
                    </div>
                  </div>

                  <div className="text-xs text-amber-300 font-semibold">{art.artisanName} ({art.location})</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{art.description}</p>

                  {/* Impact */}
                  <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-[11px] text-emerald-300 space-y-1">
                    <span className="font-bold uppercase tracking-wider block text-[9px]">Community Impact</span>
                    <p>{art.communityImpact}</p>
                  </div>
                </div>

                {/* Footer Price & Add Button */}
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">{t('workshopFee')}:</span>
                    <span className="font-black text-white text-sm">₹{art.demoPriceINR}</span>
                  </div>

                  <button
                    onClick={() => addArtisanToItinerary(art)}
                    disabled={isAlreadyAdded}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md ${
                      isAlreadyAdded
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 cursor-default'
                        : 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 hover:brightness-110 glow-cyan'
                    }`}
                  >
                    {isAlreadyAdded ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>{t('addedToItinerary')}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>{t('addToItinerary')}</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
