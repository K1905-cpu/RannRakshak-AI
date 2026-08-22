import React from 'react';
import { User, Award, Trophy, Star, Sparkles, ShieldCheck, Heart, MapPin, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';

export const Profile: React.FC = () => {
  const { gamification, activePlan } = useApp();
  const { t } = useLanguage();

  const xpPercent = Math.min(100, Math.round((gamification.xp / gamification.nextLevelXp) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2">
          <User className="w-6 h-6 text-cyan-400" />
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">
            {t('profileTitle')}
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {t('profileSubtitle')}
        </p>
      </div>

      {/* User Status Card */}
      <div className="p-8 rounded-3xl glass-panel border border-cyan-500/30 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        
        {/* Avatar & Level */}
        <div className="flex items-center gap-4 border-r border-slate-800 pr-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-amber-400 p-0.5 glow-cyan">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-3xl">
              🐪
            </div>
          </div>

          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">{t('ecoStatusLevel')}</span>
            <h2 className="text-2xl font-black text-white">{gamification.level}</h2>
            <span className="text-xs text-cyan-400 font-semibold">Next: Responsible Traveler</span>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="md:col-span-2 space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              {t('ecoPointsXp')}
            </span>
            <span className="text-xl font-black text-amber-400">
              {gamification.xp} <span className="text-xs font-semibold text-slate-400">/ {gamification.nextLevelXp} XP</span>
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-950 overflow-hidden border border-slate-800 p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-teal-400 to-cyan-400 transition-all duration-700"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">{t('tripsPlanned')}</span>
          <div className="text-2xl font-black text-white">{gamification.completedTripsCount} Trips</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">{t('artisansSupported')}</span>
          <div className="text-2xl font-black text-amber-400">{gamification.artisansSupportedCount} Workshops</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">{t('averageEcoScore')}</span>
          <div className="text-2xl font-black text-emerald-400">91 / 100</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">{t('crowdOffset')}</span>
          <div className="text-2xl font-black text-cyan-400">18% Reduced</div>
        </div>
      </div>

      {/* Badges & Achievements */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          {t('badgesAchievements')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gamification.achievements.map(ach => (
            <div
              key={ach.id}
              className={`p-5 rounded-3xl border transition-all flex items-start gap-4 ${
                ach.unlocked
                  ? 'bg-slate-900/90 border-cyan-500/30 text-slate-200 glow-cyan'
                  : 'bg-slate-950/40 border-slate-900 text-slate-500 opacity-60'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-2xl shrink-0">
                {ach.icon}
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">{ach.title}</h4>
                  <span className="text-[10px] font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                    +{ach.xpReward} XP
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{ach.description}</p>
                <span className={`text-[10px] font-extrabold uppercase block pt-1 ${ach.unlocked ? 'text-emerald-400' : 'text-slate-600'}`}>
                  {ach.unlocked ? t('unlockedStatus') : t('lockedStatus')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
