import React from 'react';
import { BarChart3, TrendingDown, Droplets, Trash2, Leaf, DollarSign, Users, Award, Sparkles } from 'lucide-react';
import { TourismImpactAgent } from '../agents/TourismImpactAgent';
import { useLanguage } from '../context/LanguageContext';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const Impact: React.FC = () => {
  const { t } = useLanguage();
  const impactData = TourismImpactAgent.calculateOverallImpact(4, 38);

  const chartMetrics = [
    { category: 'Water Saved (x100L)', baseline: 320, optimized: 145 },
    { category: 'Waste Diverted (kg)', baseline: 450, optimized: 810 },
    { category: 'Carbon Offset (kg)', baseline: 280, optimized: 580 },
    { category: 'Local Revenue (₹k)', baseline: 120, optimized: 420 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">
            {t('impactTitle')}
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {t('impactSubtitle')}
        </p>
      </div>

      {/* Main KPI Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">{t('touristPressureReduction')}</span>
            <TrendingDown className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400">↓ {impactData.touristLoadReductionPct}%</div>
          <span className="text-[11px] text-slate-400">Away from overcrowded hubs</span>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">{t('ecoScoreImprovement')}</span>
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="text-3xl font-black text-cyan-400">{impactData.ecoScoreImprovement.from} → {impactData.ecoScoreImprovement.to}</div>
          <span className="text-[11px] text-slate-400">Regional average eco score</span>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">{t('waterConserved')}</span>
            <Droplets className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="text-3xl font-black text-white">{impactData.waterSavedLiters.toLocaleString()} L</div>
          <span className="text-[11px] text-slate-400">Saved per season</span>
        </div>

        <div className="p-5 rounded-3xl glass-panel border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">{t('localVillageRevenue')}</span>
            <DollarSign className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-3xl font-black text-amber-400">₹{impactData.localRevenueGeneratedINR.toLocaleString()}</div>
          <span className="text-[11px] text-slate-400">Direct artisan economy</span>
        </div>
      </div>

      {/* Main Comparative Bar Chart */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          {t('comparativeAnalysis')}
        </h3>

        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartMetrics} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="category" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#F8FAFC'
                }}
              />
              <Bar dataKey="baseline" name="Unmanaged Tourism" fill="#EF4444" radius={[6, 6, 0, 0]} />
              <Bar dataKey="optimized" name="RannRakshak AI Managed" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Economic Impact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-white">{t('localBusinessesSupported')}</span>
          <div className="text-2xl font-black text-cyan-400">84 Village Homestays</div>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-white">{t('workshopsHeld')}</span>
          <div className="text-2xl font-black text-amber-400">340+ Workshops</div>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-white">{t('employmentDaysCreated')}</span>
          <div className="text-2xl font-black text-emerald-400">{impactData.employmentDaysCreated.toLocaleString()} Days</div>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-white">{t('carbonFootprintReduced')}</span>
          <div className="text-2xl font-black text-rose-400">{impactData.carbonReducedKg.toLocaleString()} kg CO2</div>
        </div>
      </div>

    </div>
  );
};
