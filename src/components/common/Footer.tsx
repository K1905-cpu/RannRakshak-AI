import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { DisclaimerBanner } from './DisclaimerBanner';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 pt-12 pb-8 mt-20 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐪</span>
              <span className="text-xl font-black text-white tracking-tight">
                RannRakshak <span className="text-cyan-400">AI</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md">
              AI-powered sustainable tourism planning for a healthier Great Rann of Kutch, stronger local artisan communities, and optimized carrying capacity management.
            </p>
            <div className="flex items-center gap-2 text-cyan-400 font-semibold pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Agentic AI Ecological Protection Pipeline</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Platform Views</h4>
            <ul className="space-y-2">
              <li><Link to="/dashboard" className="hover:text-cyan-400 transition-colors">Command Center Dashboard</Link></li>
              <li><Link to="/forecast" className="hover:text-cyan-400 transition-colors">AI Tourist Load Forecast</Link></li>
              <li><Link to="/planner" className="hover:text-cyan-400 transition-colors">Sustainable Trip Planner</Link></li>
              <li><Link to="/ecozones" className="hover:text-cyan-400 transition-colors">Eco-Carrying Capacity Zones</Link></li>
              <li><Link to="/communities" className="hover:text-cyan-400 transition-colors">Local Artisan Linkages</Link></li>
            </ul>
          </div>

          {/* Col 3: Tech & Hackathon */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Built With</h4>
            <ul className="space-y-2">
              <li>React 18 & TypeScript</li>
              <li>Vite & Tailwind CSS</li>
              <li>Three.js & React Three Fiber</li>
              <li>Recharts & Lucide React</li>
              <li className="text-amber-400 font-medium">100% Deterministic Local AI (No External Keys)</li>
            </ul>
          </div>

        </div>

        {/* Disclaimer */}
        <DisclaimerBanner />

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>© 2026 RannRakshak AI — Hackathon Prototype Solution.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted for Kutch Eco-Tourism with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 inline ml-1" />
          </div>
        </div>

      </div>
    </footer>
  );
};
