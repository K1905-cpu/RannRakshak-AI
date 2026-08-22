import React from 'react';
import { ShieldAlert, Droplets, Trash2, Building, AlertTriangle, Sparkles, CheckCircle2, Lock, Eye } from 'lucide-react';
import { INITIAL_ECO_ZONES } from '../data/ecoZones';
import { CarryingCapacityAgent } from '../agents/CarryingCapacityAgent';
import { useLanguage } from '../context/LanguageContext';

export const EcoZones: React.FC = () => {
  const { t } = useLanguage();
  const ecoZones = INITIAL_ECO_ZONES;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-cyan-400" />
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">
            {t('ecoZonesTitle')}
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {t('ecoZonesSubtitle')}
        </p>
      </div>

      {/* Main Capacity Summary Header Bar */}
      <div className="p-8 rounded-3xl glass-panel border border-cyan-500/30 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
        
        {/* Animated Gauge Rating */}
        <div className="flex flex-col items-center justify-center text-center p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('regionalCapacityRating')}</span>
          <div className="text-5xl font-black text-cyan-400 my-2">72 / 100</div>
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
            MODERATE CAPACITY
          </span>
        </div>

        {/* Capacity Breakdown */}
        <div className="md:col-span-3 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-cyan-400" /> {t('waterCapacity')}
              </span>
              <div className="text-xl font-bold text-white mt-1">58% Available</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                <Trash2 className="w-4 h-4 text-amber-400" /> {t('wasteDiverted')}
              </span>
              <div className="text-xl font-bold text-white mt-1">64% Managed</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                <Building className="w-4 h-4 text-emerald-400" /> {t('roadInfrastructure')}
              </span>
              <div className="text-xl font-bold text-white mt-1">70% Optimal</div>
            </div>
          </div>

          <p className="text-[11px] text-amber-300/80 italic">
            "{t('disclaimerText')}"
          </p>
        </div>

      </div>

      {/* Sensitive Eco Zones Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white tracking-tight uppercase flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          {t('sensitiveHabitats')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ecoZones.map(zone => {
            const evalResult = CarryingCapacityAgent.evaluateZone(zone);
            return (
              <div key={zone.id} className="p-6 rounded-3xl glass-panel glass-panel-hover border border-slate-800 space-y-4">
                
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">{zone.name}</h4>
                    <span className="text-xs text-slate-400 font-medium">Sensitivity: {zone.sensitivityLevel}</span>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                    zone.status === 'RESTRICTED'
                      ? 'bg-rose-950 text-rose-300 border border-rose-500/40'
                      : zone.status === 'CONTROLLED'
                      ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                  }`}>
                    {zone.status}
                  </span>
                </div>

                {/* Visitor Pressure Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-400">{t('visitorPressure')}</span>
                    <span className="text-white">{zone.visitorPressure}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        zone.visitorPressure >= 85 ? 'bg-rose-500' : zone.visitorPressure >= 60 ? 'bg-amber-500' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${zone.visitorPressure}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-800/80">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase block">{t('dailyCap')}</span>
                    <span className="font-bold text-white">{zone.recommendedDailyLimit.toLocaleString()}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase block">{t('currentVisitors')}</span>
                    <span className="font-bold text-cyan-400">{zone.currentDailyVisitors.toLocaleString()}</span>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <p>{zone.aiRecommendation}</p>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* WaterWise Kutch Section */}
      <section className="p-8 rounded-3xl glass-panel border border-cyan-500/30 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">{t('waterWiseTitle')}</h3>
              <p className="text-xs text-slate-400">{t('waterWiseSubtitle')}</p>
            </div>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-bold text-xs">
            {t('waterStress')}: 42% (Moderate)
          </div>
        </div>

        {/* Animated Water Level Indicator */}
        <div className="w-full bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-slate-300">{t('aquiferReserveLevel')}</span>
            <span className="text-cyan-400">58% Remaining</span>
          </div>
          <div className="w-full h-4 rounded-full bg-slate-900 overflow-hidden p-0.5 border border-cyan-500/30">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-teal-400 animate-pulse" style={{ width: '58%' }} />
          </div>
        </div>

        {/* Recommendations list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="font-bold text-white">Reusable Water Bottles</span>
            <p className="text-slate-400">Refill at village solar RO kiosks to eliminate plastic waste.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="font-bold text-white">Bucket Bath Preference</span>
            <p className="text-slate-400">Saves up to 60 liters of water per guest compared to showers.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="font-bold text-white">Eco Homestays</span>
            <p className="text-slate-400">Choose Bhunga resorts utilizing greywater recycling systems.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="font-bold text-white">Dry Toilet Sanitation</span>
            <p className="text-slate-400">Zero-water composting toilets in remote desert camps.</p>
          </div>
        </div>
      </section>

    </div>
  );
};
