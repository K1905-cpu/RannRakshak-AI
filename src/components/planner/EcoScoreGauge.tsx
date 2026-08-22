import React from 'react';
import { Leaf, Award } from 'lucide-react';

interface EcoScoreGaugeProps {
  score: number; // 0-100
  crowdScore?: number;
  communityScore?: number;
  waterScore?: number;
}

export const EcoScoreGauge: React.FC<EcoScoreGaugeProps> = ({
  score,
  crowdScore = 92,
  communityScore = 96,
  waterScore = 88
}) => {
  let label = 'Needs Improvement';
  let badgeColor = 'text-amber-400 bg-amber-500/10 border-amber-500/30';
  let strokeColor = '#F59E0B';

  if (score >= 90) {
    label = 'EXCELLENT';
    badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    strokeColor = '#10B981';
  } else if (score >= 75) {
    label = 'GOOD';
    badgeColor = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
    strokeColor = '#00F2FE';
  } else if (score >= 50) {
    label = 'MODERATE';
    badgeColor = 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    strokeColor = '#F59E0B';
  } else {
    label = 'NEEDS IMPROVEMENT';
    badgeColor = 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    strokeColor = '#EF4444';
  }

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col items-center justify-center space-y-4 text-center">
      
      <div className="flex items-center gap-2">
        <Leaf className="w-5 h-5 text-emerald-400" />
        <h4 className="text-base font-bold text-white uppercase tracking-wider">
          Itinerary Eco Score
        </h4>
      </div>

      {/* SVG Circular Animated Progress */}
      <div className="relative w-44 h-44 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#1E293B"
            strokeWidth="12"
            fill="transparent"
          />
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke={strokeColor}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Score */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-white tracking-tight">{score}</span>
          <span className="text-xs font-semibold text-slate-400">OUT OF 100</span>
        </div>
      </div>

      {/* Rating Badge */}
      <div className={`px-4 py-1.5 rounded-full border text-xs font-extrabold tracking-widest ${badgeColor}`}>
        {label}
      </div>

      {/* Breakdown Items */}
      <div className="w-full grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-xs">
        <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-medium block">Crowd</span>
          <span className="font-bold text-cyan-400">{crowdScore}%</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-medium block">Community</span>
          <span className="font-bold text-amber-400">{communityScore}%</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-medium block">Water</span>
          <span className="font-bold text-emerald-400">{waterScore}%</span>
        </div>
      </div>

    </div>
  );
};
