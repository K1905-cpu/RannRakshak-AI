import React, { createContext, useContext, useState, useEffect } from 'react';
import { Destination, AppMode, UserGamification, Achievement, ArtisanExperience, ItineraryPlan } from '../types';
import { INITIAL_DESTINATIONS } from '../data/destinations';
import { INITIAL_ARTISANS } from '../data/artisans';
import { SustainableItineraryAgent } from '../agents/SustainableItineraryAgent';
import { SoundManager } from '../utils/soundEffects';
import confetti from 'canvas-confetti';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextType {
  destinations: Destination[];
  artisans: ArtisanExperience[];
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  isSimulatingLive: boolean;
  setIsSimulatingLive: (sim: boolean) => void;
  showHiddenKutch: boolean;
  setShowHiddenKutch: (hidden: boolean) => void;
  selectedDestination: Destination | null;
  setSelectedDestination: (dest: Destination | null) => void;
  
  // Gamification
  gamification: UserGamification;
  addXp: (amount: number, reason: string) => void;
  
  // Accessibility
  fontSize: 'normal' | 'large' | 'xl';
  setFontSize: (size: 'normal' | 'large' | 'xl') => void;
  highContrast: boolean;
  setHighContrast: (contrast: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (motion: boolean) => void;
  
  // Toast & Notifications
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  
  // Itinerary State
  activePlan: ItineraryPlan | null;
  setActivePlan: (plan: ItineraryPlan | null) => void;
  rerouteDestination: (originalId: string, targetId: string) => void;
  addArtisanToItinerary: (artisan: ArtisanExperience) => void;
  
  // Hackathon Demo
  isDemoRunning: boolean;
  demoStage: number;
  startHackathonDemo: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [destinations, setDestinations] = useState<Destination[]>(INITIAL_DESTINATIONS);
  const [artisans] = useState<ArtisanExperience[]>(INITIAL_ARTISANS);
  const [appMode, setAppMode] = useState<AppMode>('tourist');
  const [isSimulatingLive, setIsSimulatingLive] = useState<boolean>(false);
  const [showHiddenKutch, setShowHiddenKutch] = useState<boolean>(false);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  
  // Hackathon Demo State
  const [isDemoRunning, setIsDemoRunning] = useState<boolean>(false);
  const [demoStage, setDemoStage] = useState<number>(0);

  // Accessibility States
  const [fontSize, setFontSizeState] = useState<'normal' | 'large' | 'xl'>(() => {
    return (localStorage.getItem('rann_font_size') as any) || 'normal';
  });
  const [highContrast, setHighContrastState] = useState<boolean>(() => {
    return localStorage.getItem('rann_high_contrast') === 'true';
  });
  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    return localStorage.getItem('rann_reduced_motion') === 'true';
  });

  const setFontSize = (size: 'normal' | 'large' | 'xl') => {
    setFontSizeState(size);
    localStorage.setItem('rann_font_size', size);
  };
  const setHighContrast = (contrast: boolean) => {
    setHighContrastState(contrast);
    localStorage.setItem('rann_high_contrast', contrast ? 'true' : 'false');
  };
  const setReducedMotion = (motion: boolean) => {
    setReducedMotionState(motion);
    localStorage.setItem('rann_reduced_motion', motion ? 'true' : 'false');
  };

  // Gamification State
  const [gamification, setGamification] = useState<UserGamification>(() => {
    const saved = localStorage.getItem('rann_gamification');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return {
      xp: 720,
      level: 'Eco Explorer',
      nextLevelXp: 1000,
      completedTripsCount: 2,
      artisansSupportedCount: 5,
      achievements: [
        { id: 'ach1', title: 'First Sustainable Trip', description: 'Planned an eco-friendly itinerary in Kutch', icon: '🌟', unlocked: true, xpReward: 200 },
        { id: 'ach2', title: 'Low-Crowd Explorer', description: 'Selected 3 low-pressure alternative destinations', icon: '🐪', unlocked: true, xpReward: 300 },
        { id: 'ach3', title: 'Local Artisan Supporter', description: 'Added 2+ artisan workshops to your journey', icon: '🎨', unlocked: true, xpReward: 220 },
        { id: 'ach4', title: 'Water-Conscious Traveler', description: 'Achieved 85+ Water Consciousness score', icon: '💧', unlocked: false, xpReward: 250 },
        { id: 'ach5', title: 'Hidden Kutch Explorer', description: 'Discovered Lakhpat, Nirona, and Khavda', icon: '🌵', unlocked: false, xpReward: 350 },
        { id: 'ach6', title: 'Community Champion', description: 'Directly supported over ₹2,000 in local handicraft impact', icon: '🏆', unlocked: false, xpReward: 500 }
      ]
    };
  });

  useEffect(() => {
    localStorage.setItem('rann_gamification', JSON.stringify(gamification));
  }, [gamification]);

  // Toast System
  const addToast = (title: string, message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Add Gamification XP
  const addXp = (amount: number, reason: string) => {
    setGamification(prev => {
      const newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newNextXp = prev.nextLevelXp;

      if (newXp >= 1000 && prev.level === 'Eco Explorer') {
        newLevel = 'Responsible Traveler';
        newNextXp = 2000;
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
        addToast('Level Up! 🏆', 'You are now a Responsible Traveler!', 'success');
      } else if (newXp >= 2000 && prev.level === 'Responsible Traveler') {
        newLevel = 'Rann Guardian';
        newNextXp = 5000;
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        addToast('Level Up! 👑', 'You have achieved Rann Guardian status!', 'success');
      } else {
        addToast(`+${amount} XP Earned!`, reason, 'success');
      }

      SoundManager.playSuccessTone();

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        nextLevelXp: newNextXp
      };
    });
  };

  // Initial Itinerary Plan
  const [activePlan, setActivePlan] = useState<ItineraryPlan | null>(() => {
    return SustainableItineraryAgent.generatePlan(INITIAL_DESTINATIONS, INITIAL_ARTISANS, 2, 2, 'Balanced', 'Culture');
  });

  // Switch Route Functionality
  const rerouteDestination = (originalId: string, targetId: string) => {
    setDestinations(prev => prev.map(d => {
      if (d.id === originalId) {
        return { ...d, currentTouristLoad: Math.max(25, d.currentTouristLoad - 22), riskLevel: 'MODERATE' as const };
      }
      if (d.id === targetId) {
        return { ...d, currentTouristLoad: Math.min(85, d.currentTouristLoad + 12) };
      }
      return d;
    }));

    if (activePlan) {
      const targetDest = destinations.find(d => d.id === targetId);
      if (targetDest) {
        setActivePlan(prev => {
          if (!prev) return null;
          const updatedItems = prev.items.map(item => {
            if (item.destinationId === originalId) {
              return {
                ...item,
                destinationId: targetId,
                destinationName: targetDest.name,
                activityTitle: `Explore ${targetDest.name} (AI Optimized Route)`,
                isEcoAlternative: true,
                ecoScoreImpact: +16
              };
            }
            return item;
          });
          return {
            ...prev,
            totalEcoScore: Math.min(99, prev.totalEcoScore + 9),
            crowdAvoidanceScore: Math.min(99, prev.crowdAvoidanceScore + 7),
            items: updatedItems
          };
        });
      }
    }

    addXp(150, 'Smart AI Reroute Applied');
    addToast('Route Switched! 🐪', `Switched from overloaded spot to ${destinations.find(d => d.id === targetId)?.name || 'Eco Hub'}. Eco Score improved to 91+!`, 'success');
  };

  // Add Artisan to Itinerary
  const addArtisanToItinerary = (artisan: ArtisanExperience) => {
    if (activePlan) {
      const newItem = {
        id: `artisan-item-${Date.now()}`,
        day: 1,
        timeSlot: '15:30 - 17:00',
        destinationId: artisan.destinationId,
        destinationName: artisan.location,
        activityTitle: `${artisan.name} (${artisan.artisanName})`,
        activityType: 'Cultural Workshop' as const,
        isEcoAlternative: true,
        ecoScoreImpact: +15,
        artisanId: artisan.id
      };

      setActivePlan(prev => prev ? {
        ...prev,
        totalEcoScore: Math.min(100, prev.totalEcoScore + 4),
        communityBenefitScore: Math.min(100, prev.communityBenefitScore + 5),
        items: [newItem, ...prev.items]
      } : null);
    }

    addXp(120, `Added ${artisan.craftType} Workshop`);
    addToast('Artisan Experience Added!', `${artisan.name} added to your itinerary. Supported ${artisan.artisanName}.`, 'success');
  };

  // Live Simulation Engine
  useEffect(() => {
    let interval: any;
    if (isSimulatingLive) {
      interval = setInterval(() => {
        setDestinations(prev => prev.map(d => {
          const delta = Math.floor(Math.random() * 7) - 3;
          const newLoad = Math.max(15, Math.min(98, d.currentTouristLoad + delta));
          let risk = d.riskLevel;
          if (newLoad >= 90) risk = 'CRITICAL';
          else if (newLoad >= 75) risk = 'HIGH';
          else if (newLoad >= 55) risk = 'MODERATE';
          else risk = 'LOW';
          return {
            ...d,
            currentTouristLoad: newLoad,
            currentCount: Math.round(d.capacity * (newLoad / 100)),
            riskLevel: risk
          };
        }));
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isSimulatingLive]);

  // Hackathon Automated Demo Workflow
  const startHackathonDemo = () => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    setDemoStage(1);
    addToast('🚀 Hackathon Demo Started', 'Initializing 5-Agent Cooperative Pipeline...', 'info');

    // Stage 1: Dhordo Load Spikes
    setTimeout(() => {
      setDemoStage(1);
      setDestinations(prev => prev.map(d => d.id === 'dhordo' ? { ...d, currentTouristLoad: 94, riskLevel: 'CRITICAL' } : d));
      SoundManager.playAgentPulseTone();
      addToast('Agent 1: Forecast Agent', 'ALERT: Dhordo load spiked to 94% CRITICAL capacity!', 'warning');
    }, 1500);

    // Stage 2: Carrying Capacity Alert
    setTimeout(() => {
      setDemoStage(2);
      SoundManager.playAgentPulseTone();
      addToast('Agent 2: Carrying Capacity Agent', 'Salt Crust & Water Stress threshold breached at Dhordo!', 'warning');
    }, 3800);

    // Stage 3: Sustainable Itinerary Reroute
    setTimeout(() => {
      setDemoStage(3);
      rerouteDestination('dhordo', 'hodka');
      SoundManager.playAgentPulseTone();
      addToast('Agent 3: Itinerary Agent', 'Automatic reroute triggered: Redirecting tourist flow to Hodka Village.', 'success');
    }, 6200);

    // Stage 4: Community Linkage
    setTimeout(() => {
      setDemoStage(4);
      const roganArt = artisans.find(a => a.id === 'rogan_nirona');
      if (roganArt) addArtisanToItinerary(roganArt);
      SoundManager.playAgentPulseTone();
      addToast('Agent 4: Community Agent', 'Linked visitor to Nirona Rogan Art Workshop. Direct village impact +₹500.', 'success');
    }, 8500);

    // Stage 5: Impact Dashboard Calculation
    setTimeout(() => {
      setDemoStage(5);
      SoundManager.playSuccessTone();
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.5 } });
      addToast('Agent 5: Tourism Impact Agent', 'SUCCESS! Tourism Pressure reduced by 18%, Eco Score increased 62 → 91!', 'success');
    }, 11000);

    // End Demo Stage
    setTimeout(() => {
      setDemoStage(6);
      setIsDemoRunning(false);
    }, 13500);
  };

  return (
    <AppContext.Provider
      value={{
        destinations,
        artisans,
        appMode,
        setAppMode,
        isSimulatingLive,
        setIsSimulatingLive,
        showHiddenKutch,
        setShowHiddenKutch,
        selectedDestination,
        setSelectedDestination,
        gamification,
        addXp,
        fontSize,
        setFontSize,
        highContrast,
        setHighContrast,
        reducedMotion,
        setReducedMotion,
        toasts,
        addToast,
        removeToast,
        activePlan,
        setActivePlan,
        rerouteDestination,
        addArtisanToItinerary,
        isDemoRunning,
        demoStage,
        startHackathonDemo
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
