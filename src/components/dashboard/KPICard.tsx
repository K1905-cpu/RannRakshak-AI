import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color: 'cyan' | 'amber' | 'emerald' | 'rose';
  trend?: string;
  badge?: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  title, value, subtitle, icon: Icon, color, trend, badge
}) => {
  const colorMap = {
    cyan: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10 glow-cyan',
    amber: 'border-amber-500/30 text-amber-400 bg-amber-500/10 glow-amber',
    emerald: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
    rose: 'border-rose-500/30 text-rose-400 bg-rose-500/10 glow-rose'
  };

  return (
    <div className={`p-5 rounded-3xl glass-panel glass-panel-hover border transition-all space-y-3`}>
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-2xl border ${colorMap[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        {badge && (
          <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase bg-slate-900 border border-slate-800 text-slate-300">
            {badge}
          </span>
        )}
      </div>

      <div>
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
        <div className="text-3xl font-black text-white tracking-tight mt-1 flex items-baseline gap-2">
          <span>{value}</span>
          {trend && (
            <span className="text-xs font-bold text-emerald-400">{trend}</span>
          )}
        </div>
        {subtitle && (
          <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  );
};
