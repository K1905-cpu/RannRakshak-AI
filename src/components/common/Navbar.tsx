import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Compass, LayoutDashboard, MapPin, BarChart3, 
  Menu, X, Play, Globe, TrendingUp, ShieldAlert, Users, Bot 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { ExploreDropdown } from './ExploreDropdown';
import { AIStatusPopover } from './AIStatusPopover';
import { ThemeSelector } from './ThemeSelector';
import { ProfileMenu } from './ProfileMenu';
import { Language } from '../../types';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { startHackathonDemo, isDemoRunning } = useApp();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // Detect scroll position to update sticky navbar opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const primaryNavItems = [
    { path: '/', label: t('navHome'), icon: Compass },
    { path: '/dashboard', label: t('navDashboard'), icon: LayoutDashboard },
    { path: '/planner', label: t('navPlanner'), icon: MapPin },
    { path: '/impact', label: t('navImpact'), icon: BarChart3 },
  ];

  const exploreNavItems = [
    { path: '/forecast', label: t('navForecast'), icon: TrendingUp },
    { path: '/ecozones', label: t('navEcoZones'), icon: ShieldAlert },
    { path: '/communities', label: t('navCommunities'), icon: Users },
    { path: '/agents', label: t('navAgents'), icon: Bot },
  ];

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 shadow-xl py-2'
          : 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* LEFT: Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-400 p-0.5 glow-cyan transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <span className="text-lg">🐪</span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  RannRakshak <span className="text-cyan-400">AI</span>
                </span>
                <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-widest bg-cyan-950 text-cyan-400 border border-cyan-500/40 rounded-full hidden sm:inline-block">
                  Agentic AI
                </span>
              </div>
            </div>
          </Link>

          {/* CENTER: Primary Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {primaryNavItems.slice(0, 3).map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Explore Dropdown */}
            <ExploreDropdown />

            {/* Impact Link */}
            {primaryNavItems.slice(3).map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Status, Language, Theme, Profile & Demo CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            
            {/* Hackathon Demo CTA */}
            <button
              onClick={startHackathonDemo}
              disabled={isDemoRunning}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-md transition-all ${
                isDemoRunning
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                  : 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 hover:brightness-110 glow-cyan'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isDemoRunning ? 'Running...' : '🚀 DEMO'}</span>
            </button>

            {/* Compact AI Status Badge */}
            <AIStatusPopover />

            {/* Language Selector */}
            <div className="relative flex items-center">
              <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2 pointer-events-none" />
              <select
                value={language}
                onChange={handleLanguageChange}
                className="bg-slate-900/90 text-slate-200 text-xs font-semibold pl-6 pr-2 py-1.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="gu">ગુજ</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>

            {/* Theme Selector */}
            <ThemeSelector />

            {/* Profile Compact Menu */}
            <ProfileMenu />
          </div>

          {/* Mobile Right Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={startHackathonDemo}
              disabled={isDemoRunning}
              className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-cyan-500 text-slate-950"
            >
              Demo
            </button>
            
            <AIStatusPopover />

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950/98 backdrop-blur-xl p-5 space-y-4 animate-in slide-in-from-top-2 duration-200">
          
          <div className="space-y-1">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 px-2 py-1">
              Main Pages
            </div>
            <div className="grid grid-cols-2 gap-2">
              {primaryNavItems.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                      isActive ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 px-2 py-1">
              Explore & AI Tools
            </div>
            <div className="grid grid-cols-2 gap-2">
              {exploreNavItems.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                      isActive ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Language</span>
            <select
              value={language}
              onChange={handleLanguageChange}
              className="bg-slate-900 text-slate-200 text-xs px-3 py-1.5 rounded-lg border border-slate-800"
            >
              <option value="en">English</option>
              <option value="gu">ગુજરાતી</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>

        </div>
      )}
    </header>
  );
};
