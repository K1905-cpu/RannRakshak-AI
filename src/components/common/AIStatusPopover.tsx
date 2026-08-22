import React, { useState, useRef, useEffect } from 'react';
import { Bot, ShieldCheck, Zap, Activity, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AIStatusPopover: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const { isSimulatingLive, setIsSimulatingLive } = useApp();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-2.5 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold flex items-center gap-1.5 hover:bg-emerald-900/90 transition-all shadow-sm"
        title="AI System Status"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="hidden sm:inline">AI ONLINE</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 p-4 rounded-2xl glass-panel border border-emerald-500/30 shadow-2xl z-50 space-y-3 animate-in fade-in zoom-in-95 duration-150 text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2 font-bold text-white">
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>Agentic AI System Health</span>
            </div>
            <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
              ACTIVE
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> 5 AI Agents</span>
              <span className="text-emerald-400 font-bold">100% Operational</span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-amber-400" /> Model Pipeline</span>
              <span className="text-slate-400">Local Deterministic</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <span className="text-slate-300 font-semibold flex items-center gap-1.5">
              <Zap className={`w-3.5 h-3.5 ${isSimulatingLive ? 'text-emerald-400' : 'text-slate-500'}`} />
              Live Simulation
            </span>
            <button
              onClick={() => setIsSimulatingLive(!isSimulatingLive)}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 ${
                isSimulatingLive ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  isSimulatingLive ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
