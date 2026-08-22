import React, { useState } from 'react';
import { TrendingUp, Calendar, Sun, AlertTriangle, Sparkles, CheckCircle2, Clock, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { TouristLoadForecastAgent } from '../agents/TouristLoadForecastAgent';
import { ForecastResult } from '../types';
import { TouristFlowChart } from '../components/dashboard/TouristFlowChart';
import { SoundManager } from '../utils/soundEffects';

export const Forecast: React.FC = () => {
  const { destinations, addToast } = useApp();
  const { t } = useLanguage();

  const [selectedDestId, setSelectedDestId] = useState<string>('dhordo');
  const [forecastDate, setForecastDate] = useState<string>('2026-11-15');
  const [season, setSeason] = useState<'peak' | 'normal' | 'monsoon'>('peak');
  const [isFestival, setIsFestival] = useState<boolean>(true);
  const [temperatureC, setTemperatureC] = useState<number>(32);

  const targetDest = destinations.find(d => d.id === selectedDestId) || destinations[0];

  const [forecastResult, setForecastResult] = useState<ForecastResult>(() => {
    return TouristLoadForecastAgent.forecast(targetDest, forecastDate, season, isFestival, temperatureC);
  });

  const handleRunForecast = (e: React.FormEvent) => {
    e.preventDefault();
    const result = TouristLoadForecastAgent.forecast(targetDest, forecastDate, season, isFestival, temperatureC);
    setForecastResult(result);
    SoundManager.playSuccessTone();
    addToast('AI Forecast Generated! 🔮', `Predicted ${result.predictedVisitorCount} visitors for ${result.destinationName} (${result.capacityUtilization}% capacity).`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-cyan-400" />
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">
            {t('forecastTitle')}
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {t('forecastSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Form Col */}
        <form onSubmit={handleRunForecast} className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            {t('forecastParameters')}
          </h3>

          {/* Select Destination */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('selectDestination')}</label>
            <select
              value={selectedDestId}
              onChange={e => setSelectedDestId(e.target.value)}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            >
              {destinations.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          {/* Date Picker */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('forecastDate')}</label>
            <input
              type="date"
              value={forecastDate}
              onChange={e => setForecastDate(e.target.value)}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Season Selector */}
          <div className="space-y-1">
            <label className="text-xs text-slate-300 font-semibold">{t('seasonality')}</label>
            <select
              value={season}
              onChange={e => setSeason(e.target.value as any)}
              className="w-full bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            >
              <option value="peak">{t('peakSeason')}</option>
              <option value="normal">{t('normalSeason')}</option>
              <option value="monsoon">{t('monsoonSeason')}</option>
            </select>
          </div>

          {/* Festival Event Checkbox */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-300 font-semibold">{t('fullMoonEvent')}</span>
            <input
              type="checkbox"
              checked={isFestival}
              onChange={e => setIsFestival(e.target.checked)}
              className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
            />
          </div>

          {/* Temperature Slider */}
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs text-slate-300 font-semibold">
              <span>{t('expectedTemperature')}</span>
              <span className="text-cyan-400">{temperatureC}°C</span>
            </div>
            <input
              type="range"
              min={15}
              max={45}
              value={temperatureC}
              onChange={e => setTemperatureC(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-black text-xs hover:brightness-110 shadow-lg glow-cyan flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t('runForecastBtn')}</span>
          </button>
        </form>

        {/* Right Output Col */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Result Summary Bar */}
          <div className="p-6 rounded-3xl glass-panel border border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-xl font-bold text-white">{forecastResult.destinationName}</h3>
                <span className="text-xs text-slate-400">{t('forecastDate')}: {forecastResult.forecastDate}</span>
              </div>

              <span className={`px-4 py-1.5 rounded-full text-xs font-black tracking-widest ${
                forecastResult.riskLevel === 'CRITICAL'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : forecastResult.riskLevel === 'HIGH'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}>
                RISK: {forecastResult.riskLevel}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t('predictedVisitors')}</span>
                <span className="text-2xl font-black text-white">{forecastResult.predictedVisitorCount.toLocaleString()}</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t('capacityUtilization')}</span>
                <span className="text-2xl font-black text-cyan-400">{forecastResult.capacityUtilization}%</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t('bestVisitingWindow')}</span>
                <span className="text-sm font-bold text-amber-300 flex items-center gap-1 mt-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  {forecastResult.bestVisitingTime}
                </span>
              </div>
            </div>

            {/* AI Recommendation Banner */}
            <div className="p-4 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 text-xs text-cyan-200 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold text-cyan-300 uppercase tracking-wider block">{t('aiRecommendationTitle')}</span>
                <p>{forecastResult.aiRecommendation}</p>
              </div>
            </div>
          </div>

          {/* Recharts Hourly Forecast Curve */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-3">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              {t('hourlyInfluxCurve')}
            </h4>
            <TouristFlowChart data={forecastResult.hourlyCurve.map(h => ({ time: h.time, count: h.count, capacityLimit: targetDest.capacity }))} />
          </div>

        </div>

      </div>

    </div>
  );
};
