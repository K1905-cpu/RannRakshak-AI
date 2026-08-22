import { EcoZone, Destination, ZoneStatus } from '../types';

export interface CapacityEvaluation {
  overallScore: number; // 0-100 (Higher = healthy capacity available)
  waterStressPercent: number;
  wastePressurePercent: number;
  infrastructureUtilization: number;
  status: ZoneStatus;
  disclaimer: string;
  recommendations: string[];
}

export class CarryingCapacityAgent {
  public static evaluateZone(zone: EcoZone): CapacityEvaluation {
    const waterStressPercent = 100 - zone.waterCapacityScore;
    const wastePressurePercent = 100 - zone.wasteCapacityScore;
    const infrastructureUtilization = 100 - zone.infrastructureScore;

    const overallScore = Math.round(
      (zone.waterCapacityScore * 0.4) + 
      (zone.wasteCapacityScore * 0.3) + 
      (zone.infrastructureScore * 0.3)
    );

    let status: ZoneStatus = 'OPEN';
    if (overallScore < 50 || zone.visitorPressure > 85) {
      status = 'CONTROLLED';
    }
    if (overallScore < 30 || zone.visitorPressure > 95) {
      status = 'RESTRICTED';
    }

    const recommendations: string[] = [];
    if (waterStressPercent > 60) {
      recommendations.push('Water stress elevated: Enforce water-saving fixtures & reusable water bottle initiatives.');
    }
    if (wastePressurePercent > 50) {
      recommendations.push('Waste capacity near limit: Deploy mobile zero-waste composters & dry waste collection points.');
    }
    if (zone.visitorPressure > 80) {
      recommendations.push('High ecological pressure: Throttle bus/private vehicle permits by 25%.');
    }

    return {
      overallScore,
      waterStressPercent,
      wastePressurePercent,
      infrastructureUtilization,
      status,
      disclaimer: 'This is a demonstration AI model and is not an official government calculation.',
      recommendations
    };
  }

  public static evaluateAllDestinations(destinations: Destination[]): { averageEcoScore: number; totalWaterStress: number } {
    const totalEco = destinations.reduce((sum, d) => sum + d.ecoScore, 0);
    const totalWater = destinations.reduce((sum, d) => sum + d.waterStressScore, 0);

    return {
      averageEcoScore: Math.round(totalEco / destinations.length),
      totalWaterStress: Math.round(totalWater / destinations.length)
    };
  }
}
