import React, { useState } from 'react';
import { 
  MapPin, Calendar, DollarSign, Compass, Sparkles, 
  Check, ArrowRight, Clock, Users, ShieldCheck, Heart 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SustainableItineraryAgent } from '../agents/SustainableItineraryAgent';
import { EcoScoreGauge } from '../components/planner/EcoScoreGauge';
import { AlternativeDestinations } from '../components/planner/AlternativeDestinations';
import { SoundManager } from '../utils/soundEffects';

export const Planner: React.FC = () => {
  const { destinations, artisans, activePlan, setActivePlan, addToast } = useApp();
  const { t } = useLanguage();

  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [durationDays, setDurationDays] = useState<number>(2);
  const [budgetTier, setBudgetTier] = useState<'Economy' | 'Balanced' | 'Luxury Eco'>('Balanced');
  const [travelStyle, setTravelStyle] = useState<'Nature' | 'Culture' | 'Adventure' | 'Family' | 'Photography' | 'Heritage'>('Culture');

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault();
    const newPlan = SustainableItineraryAgent.generatePlan(
      destinations, artisans, travelersCount, durationDays, budgetTier, travelStyle
    );
    setActivePlan(newPlan);
    SoundManager.playSuccessTone();
    addToast(t('toastItineraryGenerated'), `Multi-day itinerary compiled with Eco Score ${newPlan.totalEcoScore}/100.`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2">
          <MapPin className="w-6 h-6 text-cyan-400" />
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">
            {t('plannerTitle')}
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {t('plannerSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Form: Preferences */}
        <form onSubmit={handleGeneratePlan} className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            {t('travelPreferences')}
          </h3>

          {/* Travelers Count */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('numberOfTravelers')}</label>
            <input
              type="number"
              min={1}
              max={15}
              value={travelersCount}
              onChange={e => setTravelersCount(Number(e.target.value))}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Days */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('durationDays')}</label>
            <input
              type="number"
              min={1}
              max={7}
              value={durationDays}
              onChange={e => setDurationDays(Number(e.target.value))}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Budget Tier */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('budgetCategory')}</label>
            <select
              value={budgetTier}
              onChange={e => setBudgetTier(e.target.value as any)}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            >
              <option value="Economy">{t('economyEco')}</option>
              <option value="Balanced">{t('balancedAuthentic')}</option>
              <option value="Luxury Eco">{t('luxuryGlamping')}</option>
            </select>
          </div>

          {/* Travel Style */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('travelStyle')}</label>
            <select
              value={travelStyle}
              onChange={e => setTravelStyle(e.target.value as any)}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            >
              <option value="Culture">{t('cultureFocus')}</option>
              <option value="Nature">{t('natureFocus')}</option>
              <option value="Adventure">{t('adventureFocus')}</option>
              <option value="Family">{t('familyFocus')}</option>
              <option value="Photography">{t('photographyFocus')}</option>
              <option value="Heritage">{t('heritageFocus')}</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-black text-xs hover:brightness-110 shadow-lg glow-cyan flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t('generateItineraryBtn')}</span>
          </button>
        </form>

        {/* Right Output: Itinerary & Eco Score */}
        <div className="lg:col-span-2 space-y-6">
          
          {activePlan && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Eco Score Gauge */}
              <div className="md:col-span-1">
                <EcoScoreGauge
                  score={activePlan.totalEcoScore}
                  crowdScore={activePlan.crowdAvoidanceScore}
                  communityScore={activePlan.communityBenefitScore}
                  waterScore={activePlan.waterConsciousnessScore}
                />
              </div>

              {/* Itinerary Schedule Timeline */}
              <div className="md:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-cyan-400" />
                    {t('recommendedSchedule')} ({activePlan.durationDays} Days)
                  </h3>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    AI Optimized
                  </span>
                </div>

                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                  {activePlan.items.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-3.5">
                      <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-400 uppercase">Day {item.day} • {item.timeSlot}</span>
                          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                            +{item.ecoScoreImpact} Eco Points
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white">{item.activityTitle}</h4>
                        <div className="text-xs text-cyan-300 font-semibold">{item.destinationName}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Smart Alternative Destinations Section */}
          <AlternativeDestinations />

        </div>

      </div>

    </div>
  );
};
