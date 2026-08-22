export interface ImpactMetrics {
  touristLoadReductionPct: number;
  ecoScoreImprovement: { from: number; to: number };
  waterSavedLiters: number;
  wasteDivertedKg: number;
  carbonReducedKg: number;
  localRevenueGeneratedINR: number;
  artisansSupported: number;
  employmentDaysCreated: number;
}

export class TourismImpactAgent {
  public static calculateOverallImpact(
    activeSimulationsCount: number,
    ecoReroutedPercentage: number
  ): ImpactMetrics {
    const baseVisitors = 15000 + (activeSimulationsCount * 250);
    const reroutedVisitors = Math.round(baseVisitors * (ecoReroutedPercentage / 100));

    return {
      touristLoadReductionPct: Math.round(18 + (ecoReroutedPercentage * 0.12)),
      ecoScoreImprovement: {
        from: 62,
        to: Math.min(94, Math.round(62 + (ecoReroutedPercentage * 0.32)))
      },
      waterSavedLiters: Math.round(reroutedVisitors * 45), // 45L saved per rerouted tourist
      wasteDivertedKg: Math.round(reroutedVisitors * 1.8), // 1.8kg waste managed per tourist
      carbonReducedKg: Math.round(reroutedVisitors * 4.2), // 4.2kg CO2 saved from reduced idling/congestion
      localRevenueGeneratedINR: Math.round(reroutedVisitors * 1250),
      artisansSupported: Math.round(35 + (ecoReroutedPercentage * 0.8)),
      employmentDaysCreated: Math.round(reroutedVisitors * 0.4)
    };
  }
}
