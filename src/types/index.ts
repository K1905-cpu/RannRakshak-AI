export type Language = 'en' | 'gu' | 'hi';

export type AppMode = 'tourist' | 'planner';

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export type ZoneStatus = 'OPEN' | 'CONTROLLED' | 'RESTRICTED';

export interface Destination {
  id: string;
  name: string;
  nameGu: string;
  nameHi: string;
  description: string;
  coordinates: { x: number; y: number }; // Percentage coordinates on Kutch map SVG/Canvas
  currentTouristLoad: number; // percentage 0-100
  capacity: number; // Max capacity count
  currentCount: number; // Current visitors
  riskLevel: RiskLevel;
  ecoScore: number; // 0-100
  communityBenefitScore: number; // 0-100
  waterStressScore: number; // 0-100
  category: 'Major Hub' | 'Artisan Village' | 'Eco Sanctuary' | 'Heritage Site' | 'Coastal Hub';
  highlights: string[];
  aiRecommendation: string;
  isAlternativeFor?: string[];
}

export interface ArtisanExperience {
  id: string;
  name: string;
  craftType: 'Embroidery' | 'Ajrakh' | 'Rogan Art' | 'Pottery' | 'Bell Metal' | 'Traditional Music' | 'Local Cuisine' | 'Village Architecture';
  location: string;
  destinationId: string;
  artisanName: string;
  description: string;
  communityImpact: string;
  sustainabilityScore: number; // 0-100
  demoPriceINR: number;
  durationHours: number;
  badge: string;
}

export interface EcoZone {
  id: string;
  name: string;
  sensitivityLevel: 'Extreme' | 'High' | 'Moderate';
  visitorPressure: number; // 0-100
  environmentalRisk: RiskLevel;
  recommendedDailyLimit: number;
  currentDailyVisitors: number;
  status: ZoneStatus;
  waterCapacityScore: number;
  wasteCapacityScore: number;
  infrastructureScore: number;
  aiRecommendation: string;
}

export interface ItineraryItem {
  id: string;
  day: number;
  timeSlot: string;
  destinationId: string;
  destinationName: string;
  activityTitle: string;
  activityType: 'Sightseeing' | 'Cultural Workshop' | 'Nature Walk' | 'Artisan Visit' | 'Local Food';
  isEcoAlternative: boolean;
  ecoScoreImpact: number;
  artisanId?: string;
}

export interface ItineraryPlan {
  id: string;
  travelersCount: number;
  durationDays: number;
  budgetTier: 'Economy' | 'Balanced' | 'Luxury Eco';
  travelStyle: 'Nature' | 'Culture' | 'Adventure' | 'Family' | 'Photography' | 'Heritage';
  totalEcoScore: number; // 0-100
  crowdAvoidanceScore: number;
  communityBenefitScore: number;
  waterConsciousnessScore: number;
  items: ItineraryItem[];
  alternativeSuggestions: AlternativeSuggestion[];
}

export interface AlternativeSuggestion {
  originalDestinationId: string;
  originalDestinationName: string;
  originalLoad: number;
  suggestedDestinationId: string;
  suggestedDestinationName: string;
  suggestedLoad: number;
  suggestedEcoScore: number;
  reasons: string[];
}

export interface AgentStatus {
  id: string;
  name: string;
  shortName: string;
  inputs: string[];
  processing: string;
  output: string;
  status: 'ACTIVE' | 'PROCESSING' | 'IDLE';
  icon: string;
  lastExecution: string;
  metricsProcessed: number;
}

export interface UserGamification {
  xp: number;
  level: string;
  nextLevelXp: number;
  achievements: Achievement[];
  completedTripsCount: number;
  artisansSupportedCount: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  xpReward: number;
}

export interface ForecastResult {
  destinationId: string;
  destinationName: string;
  forecastDate: string;
  predictedVisitorCount: number;
  capacityUtilization: number; // percentage
  riskLevel: RiskLevel;
  bestVisitingTime: string;
  aiRecommendation: string;
  hourlyCurve: { time: string; count: number; capacityPct: number }[];
}
