import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, Award, Trophy, Eye, Star, ChevronRight, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AccessibilityMenu } from './AccessibilityMenu';

export const ProfileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { gamification } = useApp();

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

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-2 group"
        title="User Profile & Impact"
        aria-label="User Profile & Impact"
      >
        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-amber-400 p-0.5 glow-cyan">
          <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center text-xs">
            🐪
          </div>
        </div>
        <span className="hidden xl:inline text-xs font-bold text-slate-200 group-hover:text-white">
          {gamification.level}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 p-4 rounded-2xl glass-panel border border-slate-700 shadow-2xl z-50 space-y-4 animate-in fade-in zoom-in-95 duration-150">
          
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-amber-400 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-lg">
                🐪
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white">My Sustainable Journey</h4>
              <span className="text-[11px] font-extrabold text-cyan-400">{gamification.level}</span>
            </div>
          </div>

          {/* XP Bar */}
          <div className="space-y-1 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-semibold flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> Eco Points
              </span>
              <span className="font-bold text-amber-400">{gamification.xp} XP</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-amber-400"
                style={{ width: `${Math.min(100, (gamification.xp / gamification.nextLevelXp) * 100)}%` }}
              />
            </div>
          </div>

          {/* Menu Items */}
          <div className="space-y-1">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-800 flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>My Achievements & XP</span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>

            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-800 flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Travel Impact Footprint</span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>

          {/* Accessibility Option */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <AccessibilityMenu />
          </div>

        </div>
      )}
    </div>
  );
};
