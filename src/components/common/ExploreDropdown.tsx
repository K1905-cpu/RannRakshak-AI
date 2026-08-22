import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, TrendingUp, ShieldAlert, Users, Bot, 
  Droplets, Eye, Compass, Sparkles 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const ExploreDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { t } = useLanguage();

  const isExploreActive = ['/forecast', '/ecozones', '/communities', '/agents'].includes(location.pathname);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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

  const menuItems = [
    { path: '/forecast', label: t('navForecast'), icon: TrendingUp, desc: 'AI tourist load prediction model' },
    { path: '/ecozones', label: t('navEcoZones'), icon: ShieldAlert, desc: 'Carrying capacity & salt crust monitoring' },
    { path: '/communities', label: t('navCommunities'), icon: Users, desc: 'Master artisans & handicraft workshops' },
    { path: '/agents', label: t('navAgents'), icon: Bot, desc: '5-Agent cooperative network graph' },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
          isExploreActive || isOpen
            ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
        }`}
        aria-expanded={isOpen}
      >
        <Compass className="w-3.5 h-3.5 text-cyan-400" />
        <span>Explore</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-72 p-3 rounded-2xl glass-panel border border-slate-700 shadow-2xl z-50 space-y-1.5 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" /> Explore Features
          </div>

          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`p-2.5 rounded-xl flex items-start gap-3 transition-all ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold'
                    : 'hover:bg-slate-800/80 text-slate-200 hover:text-white'
                }`}
              >
                <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">{item.label}</div>
                  <div className="text-[10px] text-slate-400 leading-tight">{item.desc}</div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
