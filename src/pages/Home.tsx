import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ShieldCheck, MapPin, Users, TrendingUp, Compass, 
  ArrowRight, Heart, Leaf, Award, Eye, Bot 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { RannDesertScene } from '../components/3d/RannDesertScene';
import { KutchMap } from '../components/map/KutchMap';

export const Home: React.FC = () => {
  const { t } = useLanguage();
  const { showHiddenKutch, setShowHiddenKutch, destinations, artisans } = useApp();

  const hiddenDestinations = destinations.filter(d => ['hodka', 'nirona', 'khavda', 'lakhpat'].includes(d.id));

  const culturalCards = [
    { title: 'Kutch Embroidery', subtitle: 'Mutwa & Pakko Needlework', icon: '🪡', desc: 'Handcrafted mirror-work embroidery by rural women collectives.' },
    { title: 'Ajrakh Print', subtitle: '16-Step Natural Dyes', icon: '🎨', desc: 'Indigo & madder block printing on organic cotton fabric.' },
    { title: 'Rogan Art', subtitle: '300-Yr Persian Craft', icon: '🖌️', desc: 'Master painting using boiled castor oil & mineral pigments.' },
    { title: 'Bell Metal', subtitle: 'Zero-Waste Forging', icon: '🔔', desc: 'Hand-tuned copper bells crafted without welding joints.' },
    { title: 'Terracotta Pottery', subtitle: 'Desert Clay Earthenware', icon: '🏺', desc: 'Painted red earthen pots thrown on traditional wheels.' },
    { title: 'Desert Music', subtitle: 'Jodiya Pawa & Sufi Ballads', icon: '🎵', desc: 'Soulful pastoral double-flute ballads under full moon sky.' },
    { title: 'Kutchi Cuisine', subtitle: 'Organic Bajra & White Butter', icon: '🍲', desc: 'Farm-to-table pearl millet rotla, bharta, and fresh jaggery.' },
    { title: 'Bhunga Architecture', subtitle: 'Climate-Resilient Mud Homes', icon: '🏠', desc: 'Circular adobe structures engineered for thermal comfort.' }
  ];

  return (
    <div className="space-y-16 py-6">
      
      {/* 3D Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Overlay Banner */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-bold uppercase tracking-widest shadow-lg">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Agentic AI Decision-Support Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            RANNRAKSHAK <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300">AI</span>
          </h1>

          <p className="text-xl sm:text-2xl font-bold text-slate-200 tracking-wide">
            {t('tagline')}
          </p>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            "{t('subTitle')}"
          </p>

          {/* Working Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/planner"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-400 to-amber-400 text-slate-950 font-black text-sm tracking-wide shadow-xl hover:scale-105 transition-transform glow-cyan flex items-center gap-2"
            >
              <span>{t('planTripBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/dashboard"
              className="px-6 py-3.5 rounded-2xl glass-panel border border-slate-700 text-white hover:border-cyan-400 font-bold text-sm shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
            >
              <span>{t('commandCenterBtn')}</span>
              <Compass className="w-4 h-4 text-cyan-400" />
            </Link>
          </div>
        </div>

        {/* 3D Scene View */}
        <RannDesertScene />

      </section>

      {/* Product Vision Pipeline Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/80 border border-cyan-500/40 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Bot className="w-4 h-4" /> FROM TOURISM PRESSURE TO SUSTAINABLE ACTION
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase bg-cyan-950 text-cyan-300 border border-cyan-500/40">
              5 AGENTS COLLABORATION
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-cyan-400 font-extrabold block">STEP 1</span>
              <span className="text-sm font-black text-white">PREDICT</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-emerald-400 font-extrabold block">STEP 2</span>
              <span className="text-sm font-black text-white">PROTECT</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-amber-400 font-extrabold block">STEP 3</span>
              <span className="text-sm font-black text-white">REDISTRIBUTE</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-rose-400 font-extrabold block">STEP 4</span>
              <span className="text-sm font-black text-white">EMPOWER</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 col-span-2 md:col-span-1">
              <span className="text-[10px] text-cyan-300 font-extrabold block">STEP 5</span>
              <span className="text-sm font-black text-white">MEASURE</span>
            </div>
          </div>

          <p className="text-xs text-center text-slate-300 italic pt-1">
            "Five AI agents. One sustainable tourism decision."
          </p>
        </div>
      </section>

      {/* Stats Section (Demo Metrics) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Key Impact Statistics
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
              {t('demoMetricsLabel')}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-cyan-400">78%</div>
              <div className="text-xs text-slate-300 font-semibold">{t('touristLoadManaged')}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400">64%</div>
              <div className="text-xs text-slate-300 font-semibold">{t('ecoCapacity')}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-amber-400">24+</div>
              <div className="text-xs text-slate-300 font-semibold">{t('ecoExperiences')}</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-rose-400">1,240+</div>
              <div className="text-xs text-slate-300 font-semibold">{t('communityConnections')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY RANNRAKSHAK? Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-white tracking-tight uppercase">
            {t('whyTitle')}
          </h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Agentic AI solution solving heavy seasonal tourist pressure across fragile desert habitats.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl glass-panel glass-panel-hover border border-slate-800 space-y-3">
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 w-fit">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">{t('preventOvercrowdTitle')}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t('preventOvercrowdDesc')}</p>
          </div>

          <div className="p-6 rounded-3xl glass-panel glass-panel-hover border border-slate-800 space-y-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 w-fit">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">{t('protectEcoTitle')}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t('protectEcoDesc')}</p>
          </div>

          <div className="p-6 rounded-3xl glass-panel glass-panel-hover border border-slate-800 space-y-3">
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 w-fit">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">{t('promoteHiddenTitle')}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t('promoteHiddenDesc')}</p>
          </div>

          <div className="p-6 rounded-3xl glass-panel glass-panel-hover border border-slate-800 space-y-3">
            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 w-fit">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">{t('supportLocalTitle')}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t('supportLocalDesc')}</p>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <KutchMap />
      </section>

      {/* DISCOVER HIDDEN KUTCH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <span>🌵 DISCOVER HIDDEN KUTCH</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Toggle priority AI recommendations for serene off-beat heritage locations.
            </p>
          </div>

          <button
            onClick={() => setShowHiddenKutch(!showHiddenKutch)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold border transition-all flex items-center gap-2 ${
              showHiddenKutch
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg glow-cyan'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{showHiddenKutch ? 'Prioritizing Hidden Spots (Active)' : 'Enable Hidden Kutch Mode'}</span>
          </button>
        </div>

        {showHiddenKutch && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in duration-300">
            {hiddenDestinations.map(d => (
              <div key={d.id} className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-base">{d.name.split(' ')[0]}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                    {d.currentTouristLoad}% Crowd
                  </span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">{d.description}</p>
                <div className="text-[11px] text-amber-400 font-medium">Eco Score: {d.ecoScore}/100</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* DISCOVER THE CULTURE OF KUTCH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight">
            DISCOVER THE CULTURE OF KUTCH
          </h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Traditional handicraft heritage preserved by local artisan families across Banni & Rann clusters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {culturalCards.map((c, idx) => (
            <div key={idx} className="p-5 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-2">
              <div className="text-3xl mb-1">{c.icon}</div>
              <h4 className="text-base font-bold text-white">{c.title}</h4>
              <span className="text-[11px] font-semibold text-cyan-400 block">{c.subtitle}</span>
              <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
