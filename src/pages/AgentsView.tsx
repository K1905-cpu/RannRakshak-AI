import React from 'react';
import { Bot, Play, Sparkles } from 'lucide-react';
import { AgentNetworkGraph } from '../components/agents/AgentNetworkGraph';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';

export const AgentsView: React.FC = () => {
  const { startHackathonDemo, isDemoRunning } = useApp();
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-cyan-400" />
            <h1 className="text-3xl font-black text-white tracking-tight uppercase">
              {t('agentsTitle')}
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('agentsSubtitle')}
          </p>
        </div>

        <button
          onClick={startHackathonDemo}
          disabled={isDemoRunning}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-black text-xs hover:brightness-110 shadow-lg glow-cyan flex items-center gap-2"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>{t('hackathonDemoBtn')}</span>
        </button>
      </div>

      {/* Network Graph */}
      <AgentNetworkGraph />

    </div>
  );
};
