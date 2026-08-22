import { Destination, EcoZone, ArtisanExperience } from '../types';
import { TouristLoadForecastAgent } from './TouristLoadForecastAgent';
import { CarryingCapacityAgent } from './CarryingCapacityAgent';
import { SustainableItineraryAgent } from './SustainableItineraryAgent';
import { LocalCommunityAgent } from './LocalCommunityAgent';
import { TourismImpactAgent } from './TourismImpactAgent';

export interface ScenarioParameters {
  touristInflowPct: number; // 50 - 150 %
  festivalPressure: 'LOW' | 'MEDIUM' | 'HIGH';
  waterAvailabilityPct: number; // 30 - 100 %
  temperatureC: number;
  roadCapacityPct: number; // 40 - 100 %
  ecoSensitivityPct: number; // 50 - 100 %
}

export interface OptimizationWeights {
  ecologyWeight: number; // e.g. 0.35
  communityWeight: number; // e.g. 0.25
  touristExperienceWeight: number; // e.g. 0.20
  waterWeight: number; // e.g. 0.10
  travelEfficiencyWeight: number; // e.g. 0.10
}

export interface DecisionEngineResult {
  dhordoOriginalPressure: number;
  dhordoManagedPressure: number;
  originalEcoScore: number;
  managedEcoScore: number;
  originalWaterStress: number;
  managedWaterStress: number;
  communityBenefitGainPct: number;
  touristSatisfactionScore: number; // 0 - 100
  overallSustainabilityScore: number; // 0 - 100
  redistributedVisitorsCount: number;
  redistributionMap: Record<string, number>; // destId -> visitorDelta (+/-)
  recommendedPrimaryAlternative: string;
  reasons: string[];
  confidencePct: number;
}

export interface AgentWorkflowState {
  agentName: 'Forecast Agent' | 'Capacity Agent' | 'Itinerary Agent' | 'Community Agent' | 'Impact Agent' | 'AI Orchestrator';
  status: 'IDLE' | 'ANALYZING' | 'COMPLETE';
  message: string;
}

export interface AIActivityLog {
  id: string;
  timestamp: string;
  agent: string;
  action: string;
  impactLevel: 'INFO' | 'WARN' | 'SUCCESS';
}

export class AIOrchestrator {
  
  /**
   * Evaluates the complete 5-agent pipeline and returns an optimized decision
   */
  public static evaluateDecision(
    destinations: Destination[],
    scenario: ScenarioParameters,
    weights: OptimizationWeights
  ): DecisionEngineResult {
    // 1. Calculate Base Dhordo Load under Inflow multiplier
    const baseInflowMultiplier = scenario.touristInflowPct / 100;
    const festivalMultiplier = scenario.festivalPressure === 'HIGH' ? 1.3 : scenario.festivalPressure === 'MEDIUM' ? 1.15 : 1.0;
    
    const dhordoRawLoad = Math.min(100, Math.round(94 * baseInflowMultiplier * festivalMultiplier));
    const dhordoOriginalPressure = dhordoRawLoad;

    // 2. Compute Redistribution
    const redistributedCount = Math.round(5200 * (dhordoOriginalPressure / 94) * 0.22);
    const dhordoManagedPressure = Math.max(50, Math.round(dhordoOriginalPressure - 18 * baseInflowMultiplier));

    // Map of flow deltas
    const redistributionMap: Record<string, number> = {
      dhordo: -redistributedCount,
      hodka: Math.round(redistributedCount * 0.39),
      nirona: Math.round(redistributedCount * 0.30),
      khavda: Math.round(redistributedCount * 0.31)
    };

    // 3. Compute Scores
    const originalEcoScore = Math.max(35, Math.round(62 - (scenario.touristInflowPct - 100) * 0.3));
    const managedEcoScore = Math.min(98, Math.round(originalEcoScore + 27 * weights.ecologyWeight * 2.5));

    const originalWaterStress = Math.min(95, Math.round((100 - scenario.waterAvailabilityPct) * 0.6 + 32));
    const managedWaterStress = Math.max(25, Math.round(originalWaterStress - 23));

    const communityBenefitGainPct = Math.round(24 * (weights.communityWeight / 0.25));

    // Tourist Satisfaction Score (Crowd Comfort + Experience Quality + Travel Efficiency)
    const crowdComfort = Math.round(100 - dhordoManagedPressure * 0.6);
    const touristSatisfactionScore = Math.min(96, Math.round(crowdComfort * 0.4 + 48 + weights.touristExperienceWeight * 40));

    // Overall Kutch Sustainability Score
    const overallSustainabilityScore = Math.min(99, Math.round(
      managedEcoScore * weights.ecologyWeight +
      (100 - managedWaterStress) * weights.waterWeight +
      (communityBenefitGainPct + 65) * weights.communityWeight +
      touristSatisfactionScore * weights.touristExperienceWeight +
      85 * weights.travelEfficiencyWeight
    ));

    return {
      dhordoOriginalPressure,
      dhordoManagedPressure,
      originalEcoScore,
      managedEcoScore,
      originalWaterStress,
      managedWaterStress,
      communityBenefitGainPct,
      touristSatisfactionScore,
      overallSustainabilityScore,
      redistributedVisitorsCount: redistributedCount,
      redistributionMap,
      recommendedPrimaryAlternative: 'Hodka Village Eco-Resorts',
      reasons: [
        `Dhordo projected capacity reached ${dhordoOriginalPressure}% under current influx parameters.`,
        `Hodka offers authentic mud-house Bhunga eco-resorts with only 46% crowd pressure.`,
        `Nirona and Khavda artisan workshops absorb visitor load while boosting local village revenue by +${communityBenefitGainPct}%.`,
        `Water stress reduced from ${originalWaterStress}% to ${managedWaterStress}% across desert aquifer zones.`
      ],
      confidencePct: 87
    };
  }

  /**
   * Generates deterministic timestamped activity stream logs
   */
  public static generateActivityLogs(): AIActivityLog[] {
    const now = new Date();
    const formatTime = (secondsAgo: number) => {
      const d = new Date(now.getTime() - secondsAgo * 1000);
      return d.toTimeString().split(' ')[0];
    };

    return [
      {
        id: 'log-1',
        timestamp: formatTime(18),
        agent: 'Tourist Load Forecast Agent',
        action: 'Detected critical 94% visitor overload influx at White Rann hub.',
        impactLevel: 'WARN'
      },
      {
        id: 'log-2',
        timestamp: formatTime(15),
        agent: 'Ecological Capacity Agent',
        action: 'Flagged salt crust habitat vulnerability & 88% water stress limit.',
        impactLevel: 'WARN'
      },
      {
        id: 'log-3',
        timestamp: formatTime(12),
        agent: 'AI Orchestrator',
        action: 'Initiated 22% tourist redistribution model across Banni & North Kutch clusters.',
        impactLevel: 'INFO'
      },
      {
        id: 'log-4',
        timestamp: formatTime(9),
        agent: 'Sustainable Itinerary Agent',
        action: 'Rerouted 1,150 visitors to Hodka (450), Nirona (350), and Khavda (350).',
        impactLevel: 'SUCCESS'
      },
      {
        id: 'log-5',
        timestamp: formatTime(6),
        agent: 'Local Community Agent',
        action: 'Embedded Rogan Art & Ajrakh block printing workshops into active itineraries.',
        impactLevel: 'SUCCESS'
      },
      {
        id: 'log-6',
        timestamp: formatTime(2),
        agent: 'Tourism Impact Agent',
        action: 'Finalized decision: Eco Score improved 62 → 89, Water Stress dropped 61% → 38%.',
        impactLevel: 'SUCCESS'
      }
    ];
  }
}
