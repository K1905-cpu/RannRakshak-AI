import React, { useState } from 'react';
import { Bot, TrendingUp, ShieldAlert, MapPin, Users, BarChart3, ArrowRight, CheckCircle2, Activity } from 'lucide-react';
import { AgentStatus } from '../../types';

export const AgentNetworkGraph: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<AgentStatus | null>(null);

  const agents: AgentStatus[] = [
    {
      id: 'agent1',
      name: 'Tourist Load Forecasting Agent',
      shortName: 'Forecast Agent',
      inputs: ['Historical Visitor Data', 'Seasonality', 'Festival Dates (Rann Utsav)', 'Weather Temp'],
      processing: 'Multi-factor deterministic demand curve & hourly crowding prediction model',
      output: 'Predicted visitor count & peak hour risk classification (<60%, 60-80%, 80-95%, >95%)',
      status: 'ACTIVE',
      icon: 'TrendingUp',
      lastExecution: 'Just now (0.4s)',
      metricsProcessed: 14200
    },
    {
      id: 'agent2',
      name: 'Ecological Carrying Capacity Agent',
      shortName: 'Capacity Agent',
      inputs: ['Water Stress Index', 'Waste Capacity', 'Salt Crust Vulnerability', 'Fauna Reserve Caps'],
      processing: 'Real-time environmental stress indexing & zone restriction status engine',
      output: 'Zone Carrying Capacity Score (0-100) & Status (OPEN, CONTROLLED, RESTRICTED)',
      status: 'ACTIVE',
      icon: 'ShieldAlert',
      lastExecution: 'Just now (0.2s)',
      metricsProcessed: 9800
    },
    {
      id: 'agent3',
      name: 'Sustainable Itinerary Recommendation Agent',
      shortName: 'Itinerary Agent',
      inputs: ['Traveler Preferences', 'Duration', 'Budget', 'Forecast Risk', 'Capacity Limits'],
      processing: 'Constraint satisfaction routing algorithm & dynamic alternative destination injector',
      output: 'Multi-day smart itinerary, Eco Score (0-100) & instant route rebalancing suggestions',
      status: 'ACTIVE',
      icon: 'MapPin',
      lastExecution: 'Just now (0.6s)',
      metricsProcessed: 18500
    },
    {
      id: 'agent4',
      name: 'Local Artisan & Community Linkage Agent',
      shortName: 'Community Agent',
      inputs: ['Artisan Village Clusters', 'Master Craftsmen (Rogan, Ajrakh, Embroidery)', 'Workshop Slots'],
      processing: 'Economic impact distribution model & authentic handicraft matching engine',
      output: 'Curated artisan experiences, village revenue projection (₹) & direct family support',
      status: 'ACTIVE',
      icon: 'Users',
      lastExecution: 'Just now (0.3s)',
      metricsProcessed: 6400
    },
    {
      id: 'agent5',
      name: 'Tourism Impact Dashboard Agent',
      shortName: 'Impact Agent',
      inputs: ['Rerouted Visitor Numbers', 'Water Savings (L)', 'Carbon Offset (kg)', 'Village Earnings (₹)'],
      processing: 'Aggregated macro environmental & socio-economic metrics synthesizer',
      output: 'Live impact reduction percentages, before/after comparative charts & government reports',
      status: 'ACTIVE',
      icon: 'BarChart3',
      lastExecution: 'Just now (0.5s)',
      metricsProcessed: 22000
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Network Graph Visual Container */}
      <div className="relative w-full min-h-[460px] rounded-3xl glass-panel border border-cyan-500/30 p-8 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
        
        {/* Background Grid & Glow */}
        <div className="absolute inset-0 kutch-grid-pattern opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />

        {/* Center Node: RannRakshak Core */}
        <div className="relative z-20 p-6 rounded-full bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-400 p-1 glow-cyan animate-float-slow">
          <div className="w-24 h-24 rounded-full bg-slate-950 flex flex-col items-center justify-center text-center p-2">
            <Bot className="w-8 h-8 text-cyan-400 mb-1" />
            <span className="text-[10px] font-black text-white tracking-wider uppercase">RannRakshak AI</span>
            <span className="text-[8px] text-cyan-300 font-bold">5 AGENT PIPELINE</span>
          </div>
        </div>

        {/* Animated Connecting SVG Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
          <g stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6">
            <line x1="50%" y1="50%" x2="20%" y2="25%" className="animate-pulse" />
            <line x1="50%" y1="50%" x2="80%" y2="25%" className="animate-pulse" />
            <line x1="50%" y1="50%" x2="15%" y2="75%" className="animate-pulse" />
            <line x1="50%" y1="50%" x2="85%" y2="75%" className="animate-pulse" />
            <line x1="50%" y1="50%" x2="50%" y2="88%" className="animate-pulse" />
          </g>
        </svg>

        {/* 5 Cooperating Agent Satellite Nodes */}
        <div className="relative z-20 w-full max-w-4xl grid grid-cols-2 md:grid-cols-5 gap-4 mt-8 text-center">
          {agents.map(ag => {
            const isSelected = selectedAgent?.id === ag.id;
            return (
              <button
                key={ag.id}
                onClick={() => setSelectedAgent(ag)}
                className={`p-4 rounded-2xl border transition-all flex flex-col items-center justify-between space-y-2 cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-950/90 border-cyan-400 text-cyan-200 glow-cyan scale-105'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:scale-102'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-white line-clamp-1">{ag.shortName}</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  {ag.status}
                </span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Selected Agent Inspector Panel */}
      {selectedAgent && (
        <div className="p-6 rounded-3xl bg-slate-900/95 border border-cyan-500/40 space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">{selectedAgent.name}</h4>
                <span className="text-xs text-slate-400">Agent ID: {selectedAgent.id} • Processed {selectedAgent.metricsProcessed.toLocaleString()} metrics</span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {selectedAgent.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="font-bold text-cyan-400 uppercase tracking-wider block">Agent Inputs</span>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                {selectedAgent.inputs.map((inp, idx) => (
                  <li key={idx}>{inp}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="font-bold text-amber-400 uppercase tracking-wider block">Processing Engine</span>
              <p className="text-slate-300 leading-relaxed">{selectedAgent.processing}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="font-bold text-emerald-400 uppercase tracking-wider block">Agent Output</span>
              <p className="text-slate-300 leading-relaxed">{selectedAgent.output}</p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
