import React, { useState } from 'react';
import { Sliders, Play, Sparkles, AlertTriangle, Droplets, Thermometer, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { AIOrchestrator, ScenarioParameters, DecisionEngineResult } from '../../agents/AIOrchestrator';
import { SoundManager } from '../../utils/soundEffects';

export const WhatIfSimulator: React.FC = () => {
  const { t } = useLanguage();
  const { destinations, addToast } = useApp();

  const [inflowPct, setInflowPct] = useState<number>(110);
  const [festival, setFestival] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('HIGH');
  const [waterPct, setWaterPct] = useState<number>(58);
  const [temperatureC, setTemperatureC] = useState<number>(34);
  const [roadCapPct, setRoadCapPct] = useState<number>(75);
  const [ecoSensitivityPct, setEcoSensitivityPct] = useState<number>(85);

  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const defaultWeights = {
    ecologyWeight: 0.35,
    communityWeight: 0.25,
    touristExperienceWeight: 0.20,
    waterWeight: 0.10,
    travelEfficiencyWeight: 0.10
  };

  const [simulationResult, setSimulationResult] = useState<DecisionEngineResult>(() => {
    return AIOrchestrator.evaluateDecision(destinations, {
      touristInflowPct: 110,
      festivalPressure: 'HIGH',
      waterAvailabilityPct: 58,
      temperatureC: 34,
      roadCapacityPct: 75,
      ecoSensitivityPct: 85
    }, defaultWeights);
  });

  const handleRunScenario = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSimulating(true);
    SoundManager.playClickTone();

    setTimeout(() => {
      const scenario: ScenarioParameters = {
        touristInflowPct: inflowPct,
        festivalPressure: festival,
        waterAvailabilityPct: waterPct,
        temperatureC,
        roadCapacityPct: roadCapPct,
        ecoSensitivityPct
      };

      const res = AIOrchestrator.evaluateDecision(destinations, scenario, defaultWeights);
      setSimulationResult(res);
      setIsSimulating(false);
      SoundManager.playSuccessTone();
      addToast('Scenario Simulation Complete! 🔮', `Dhordo load predicted at ${res.dhordoOriginalPressure}%. AI redistributed ${res.redistributedVisitorsCount} visitors.`, 'success');
    }, 600);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/40 shadow-2xl space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 glow-cyan">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-tight">{t('whatIfTitle')}</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-cyan-950 text-cyan-400 border border-cyan-500/40">
                SIMULATION ENGINE
              </span>
            </div>
            <p className="text-xs text-slate-400">{t('whatIfSubtitle')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Controls Column */}
        <form onSubmit={handleRunScenario} className="lg:col-span-5 space-y-4 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
          
          {/* Tourist Inflow Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">{t('touristInflowLabel')}</span>
              <span className="text-cyan-400 font-bold">{inflowPct}%</span>
            </div>
            <input
              type="range"
              min={50}
              max={150}
              value={inflowPct}
              onChange={e => setInflowPct(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Festival Intensity Selector */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('festivalPressureLabel')}</label>
            <select
              value={festival}
              onChange={e => setFestival(e.target.value as any)}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            >
              <option value="LOW">Low (Regular Off-Peak)</option>
              <option value="MEDIUM">Medium (Weekend Weekend)</option>
              <option value="HIGH">High (Full Moon Rann Utsav Peak)</option>
            </select>
          </div>

          {/* Water Availability Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">{t('waterAvailabilityLabel')}</span>
              <span className="text-cyan-400 font-bold">{waterPct}%</span>
            </div>
            <input
              type="range"
              min={30}
              max={100}
              value={waterPct}
              onChange={e => setWaterPct(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Temperature Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">{t('temperatureLabel')}</span>
              <span className="text-amber-400 font-bold">{temperatureC}°C</span>
            </div>
            <input
              type="range"
              min={15}
              max={45}
              value={temperatureC}
              onChange={e => setTemperatureC(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Environmental Sensitivity */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">{t('ecoSensitivityLabel')}</span>
              <span className="text-emerald-400 font-bold">{ecoSensitivityPct}%</span>
            </div>
            <input
              type="range"
              min={50}
              max={100}
              value={ecoSensitivityPct}
              onChange={e => setEcoSensitivityPct(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={isSimulating}
            className={`w-full py-3 rounded-xl text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all shadow-lg glow-cyan ${
              isSimulating
                ? 'bg-amber-400 animate-pulse'
                : 'bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isSimulating ? 'SIMULATING SCENARIO...' : t('runScenarioBtn')}</span>
          </button>
        </form>

        {/* Right Output Column */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-cyan-500/30 space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> {t('decisionRecommendationTitle')}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-900 text-slate-300 border border-slate-800">
                {t('simulatedDemoTag')}
              </span>
            </div>

            {/* Main AI Verdict Recommendation */}
            <div className="p-4 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-xs text-cyan-200 leading-relaxed font-semibold">
              Redirect {simulationResult.redistributedVisitorsCount.toLocaleString()} visitors ({Math.round((simulationResult.redistributedVisitorsCount/5200)*100)}% of influx) away from Dhordo towards Hodka, Nirona & Khavda.
            </div>

            {/* Impact Grid Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Dhordo Load</span>
                <span className="text-lg font-black text-rose-400">{simulationResult.dhordoOriginalPressure}%</span>
                <span className="text-[10px] text-emerald-400 block font-bold">→ {simulationResult.dhordoManagedPressure}%</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Eco Score</span>
                <span className="text-lg font-black text-slate-400">{simulationResult.originalEcoScore}</span>
                <span className="text-[10px] text-cyan-400 block font-bold">→ {simulationResult.managedEcoScore}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Water Stress</span>
                <span className="text-lg font-black text-amber-400">{simulationResult.originalWaterStress}%</span>
                <span className="text-[10px] text-emerald-400 block font-bold">→ {simulationResult.managedWaterStress}%</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Community Gain</span>
                <span className="text-lg font-black text-emerald-400">+{simulationResult.communityBenefitGainPct}%</span>
                <span className="text-[10px] text-slate-400 block font-semibold">Village Revenue</span>
              </div>
            </div>

            {/* Reasons Bullets */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{t('whyDidAiChooseThis')}</span>
              <ul className="space-y-1 text-xs text-slate-300">
                {simulationResult.reasons.map((r, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
