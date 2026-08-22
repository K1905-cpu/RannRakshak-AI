import React, { useState, useEffect } from 'react';
import { Bot, Play, CheckCircle2, Sparkles, Activity, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { AIOrchestrator, AIActivityLog } from '../../agents/AIOrchestrator';

export const LiveAgentWorkflow: React.FC = () => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState<number>(5);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [logs, setLogs] = useState<AIActivityLog[]>(() => AIOrchestrator.generateActivityLogs());

  const agents = [
    { name: 'Forecast Agent', role: 'Analyzes tourist pressure & arrival curves', icon: '📈' },
    { name: 'Capacity Agent', role: 'Evaluates water table stress & salt crust limits', icon: '🛡️' },
    { name: 'Itinerary Agent', role: 'Searches lower-pressure heritage alternatives', icon: '🗺️' },
    { name: 'Community Agent', role: 'Calculates direct artisan family economic benefit', icon: '🧵' },
    { name: 'Impact Agent', role: 'Quantifies regional Eco Score improvement', icon: '📊' },
    { name: 'AI Orchestrator', role: 'Finalizes multi-objective redistribution decision', icon: '🧠' }
  ];

  const handleRunWorkflow = () => {
    setIsSimulating(true);
    setActiveStep(0);

    const interval = setInterval(() => {
      setActiveStep(prev => {
        if (prev >= agents.length - 1) {
          clearInterval(interval);
          setIsSimulating(false);
          setLogs(AIOrchestrator.generateActivityLogs());
          return agents.length - 1;
        }
        return prev + 1;
      });
    }, 800);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 glow-cyan">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-tight">LIVE AGENT WORKFLOW PIPELINE</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                COOPERATIVE AI
              </span>
            </div>
            <p className="text-xs text-slate-400">Autonomous step-by-step communication between specialized AI agents.</p>
          </div>
        </div>

        <button
          onClick={handleRunWorkflow}
          disabled={isSimulating}
          className={`px-4 py-2 rounded-xl text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md ${
            isSimulating
              ? 'bg-amber-400 animate-pulse'
              : 'bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 glow-cyan'
          }`}
        >
          <Play className="w-4 h-4 fill-current" />
          <span>{isSimulating ? 'SIMULATING WORKFLOW...' : 'TRIGGER AGENT PIPELINE'}</span>
        </button>
      </div>

      {/* Agents Stepper Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((ag, idx) => {
          const isPassed = activeStep > idx;
          const isCurrent = activeStep === idx;

          return (
            <div
              key={ag.name}
              className={`p-4 rounded-2xl border transition-all space-y-2 ${
                isCurrent
                  ? 'bg-cyan-950/90 border-cyan-400 text-cyan-200 glow-cyan scale-102'
                  : isPassed
                  ? 'bg-slate-900/80 border-slate-800 text-slate-300'
                  : 'bg-slate-950/40 border-slate-900 opacity-50 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{ag.icon}</span>
                  <h4 className="text-xs font-bold text-white">{ag.name}</h4>
                </div>

                <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                  isPassed
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                    : isCurrent
                    ? 'bg-cyan-950 text-cyan-300 border border-cyan-400 animate-pulse'
                    : 'bg-slate-950 text-slate-500 border border-slate-800'
                }`}>
                  {isPassed ? 'COMPLETE' : isCurrent ? 'ANALYZING...' : 'IDLE'}
                </span>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed">{ag.role}</p>
            </div>
          );
        })}
      </div>

      {/* Timestamped Activity Stream */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
            <Activity className="w-4 h-4 text-cyan-400" /> AI ACTIVITY STREAM LOG
          </span>
          <span className="text-[10px] text-slate-400 font-mono">REAL-TIME DETERMINISTIC SIMULATION</span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-2 text-xs font-mono">
          {logs.map(log => (
            <div key={log.id} className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
              <span className="text-slate-400 text-[10px] shrink-0 pt-0.5">{log.timestamp}</span>
              <div className="flex-1 space-y-0.5">
                <span className="font-bold text-cyan-300 block text-[11px]">{log.agent}</span>
                <p className="text-slate-300 text-[11px]">{log.action}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
