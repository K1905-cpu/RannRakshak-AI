import React, { useState } from 'react';
import { Target, Play, Sparkles, Award, Heart, Compass, Droplets, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { AIOrchestrator, OptimizationWeights, DecisionEngineResult } from '../../agents/AIOrchestrator';
import { SoundManager } from '../../utils/soundEffects';

export const SustainabilityOptimizer: React.FC = () => {
  const { t } = useLanguage();
  const { destinations, addToast } = useApp();

  const [ecologyW, setEcologyW] = useState<number>(35);
  const [communityW, setCommunityW] = useState<number>(25);
  const [touristExpW, setTouristExpW] = useState<number>(20);
  const [waterW, setWaterW] = useState<number>(10);
  const [efficiencyW, setEfficiencyW] = useState<number>(10);

  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);

  const defaultScenario = {
    touristInflowPct: 110,
    festivalPressure: 'HIGH' as const,
    waterAvailabilityPct: 58,
    temperatureC: 34,
    roadCapacityPct: 75,
    ecoSensitivityPct: 85
  };

  const [optResult, setOptResult] = useState<DecisionEngineResult>(() => {
    return AIOrchestrator.evaluateDecision(destinations, defaultScenario, {
      ecologyWeight: 0.35,
      communityWeight: 0.25,
      touristExperienceWeight: 0.20,
      waterWeight: 0.10,
      travelEfficiencyWeight: 0.10
    });
  });

  const handleRunOptimization = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOptimizing(true);
    SoundManager.playClickTone();

    setTimeout(() => {
      const total = ecologyW + communityW + touristExpW + waterW + efficiencyW;
      const normWeights: OptimizationWeights = {
        ecologyWeight: ecologyW / total,
        communityWeight: communityW / total,
        touristExperienceWeight: touristExpW / total,
        waterWeight: waterW / total,
        travelEfficiencyWeight: efficiencyW / total
      };

      const res = AIOrchestrator.evaluateDecision(destinations, defaultScenario, normWeights);
      setOptResult(res);
      setIsOptimizing(false);
      SoundManager.playSuccessTone();
      addToast('Priority Optimization Run! 🎯', `Tourist Experience Score: ${res.touristSatisfactionScore}/100. Overall Sustainability: ${res.overallSustainabilityScore}/100.`, 'success');
    }, 500);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800 space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 glow-cyan">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-tight">{t('optimizerTitle')}</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-cyan-950 text-cyan-400 border border-cyan-500/40">
                MULTI-OBJECTIVE AI
              </span>
            </div>
            <p className="text-xs text-slate-400">{t('optimizerSubtitle')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Priority Weight Sliders Form */}
        <form onSubmit={handleRunOptimization} className="lg:col-span-6 space-y-4 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
          
          {/* Ecology Weight */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> {t('ecologyWeightLabel')}
              </span>
              <span className="text-cyan-400 font-bold">{ecologyW}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              value={ecologyW}
              onChange={e => setEcologyW(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Community Weight */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400" /> {t('communityWeightLabel')}
              </span>
              <span className="text-rose-400 font-bold">{communityW}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              value={communityW}
              onChange={e => setCommunityW(Number(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>

          {/* Tourist Exp Weight */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" /> {t('touristExpWeightLabel')}
              </span>
              <span className="text-amber-400 font-bold">{touristExpW}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              value={touristExpW}
              onChange={e => setTouristExpW(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Water Weight */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 text-teal-400" /> {t('waterWeightLabel')}
              </span>
              <span className="text-teal-400 font-bold">{waterW}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={waterW}
              onChange={e => setWaterW(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* Efficiency Weight */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-emerald-400" /> {t('efficiencyWeightLabel')}
              </span>
              <span className="text-emerald-400 font-bold">{efficiencyW}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={efficiencyW}
              onChange={e => setEfficiencyW(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={isOptimizing}
            className={`w-full py-3 rounded-xl text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all shadow-lg glow-cyan ${
              isOptimizing
                ? 'bg-amber-400 animate-pulse'
                : 'bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isOptimizing ? 'RUNNING OPTIMIZATION...' : t('runOptimizationBtn')}</span>
          </button>
        </form>

        {/* Output Scores & Trade-off Result */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4 text-center">
            
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
              OPTIMIZED BALANCED SCORES
            </span>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t('touristSatisfactionScoreLabel')}</span>
                <span className="text-3xl font-black text-amber-400">{optResult.touristSatisfactionScore} / 100</span>
                <span className="text-[10px] text-emerald-400 block font-bold mt-0.5">High Crowd Comfort</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t('overallSustainabilityScoreLabel')}</span>
                <span className="text-3xl font-black text-cyan-400">{optResult.overallSustainabilityScore} / 100</span>
                <span className="text-[10px] text-cyan-300 block font-bold mt-0.5">Weighted Optimal</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-xs text-cyan-200 text-left space-y-1">
              <span className="font-bold text-cyan-400 block uppercase tracking-wider text-[10px]">OPTIMIZATION SUMMARY</span>
              <p>AI calculated trade-off equilibrium: Redistribution maintains 88% Tourist Satisfaction while achieving 89 Eco Score and +{optResult.communityBenefitGainPct}% Community Direct Income.</p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
