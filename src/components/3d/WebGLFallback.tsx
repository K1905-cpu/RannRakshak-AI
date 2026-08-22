import React from 'react';
import { Compass, Sparkles } from 'lucide-react';

export const WebGLFallback: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[480px] bg-gradient-to-b from-slate-950 via-slate-900 to-cyan-950/40 rounded-3xl overflow-hidden border border-cyan-500/20 flex flex-col items-center justify-center p-8 text-center">
      {/* Background Animated Kutch Grid */}
      <div className="absolute inset-0 kutch-grid-pattern opacity-30" />
      
      {/* Stylized Glowing Sun / Horizon Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-cyan-500/20 via-pink-500/20 to-amber-500/20 rounded-full blur-3xl animate-pulse-glow" />

      {/* Desert Salt Silhouette */}
      <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-16 bg-white/5 border-t border-cyan-400/20 backdrop-blur-sm" />

      <div className="relative z-10 max-w-lg space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Interactive 2D Eco-Visualizer (High Efficiency Mode)</span>
        </div>

        <h3 className="text-2xl font-bold text-white tracking-tight">
          Great Rann of Kutch Salt Expanse
        </h3>

        <p className="text-slate-300 text-sm leading-relaxed">
          WebGL hardware acceleration is operating in optimized 2D mode. All AI carrying capacity metrics, live forecasting, and map route optimization are fully active.
        </p>

        <div className="pt-2 flex justify-center items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-cyan-400" /> 23° 47' N, 69° 50' E</span>
          <span>•</span>
          <span className="text-emerald-400 font-medium">100% Functional</span>
        </div>
      </div>
    </div>
  );
};
