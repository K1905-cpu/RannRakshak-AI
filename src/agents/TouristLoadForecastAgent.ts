import { Destination, ForecastResult, RiskLevel } from '../types';

export class TouristLoadForecastAgent {
  public static forecast(
    destination: Destination,
    dateStr: string,
    season: 'peak' | 'normal' | 'monsoon',
    isFestival: boolean,
    temperatureC: number
  ): ForecastResult {
    let multiplier = 1.0;
    if (season === 'peak') multiplier *= 1.45;
    if (season === 'monsoon') multiplier *= 0.4;
    if (isFestival) multiplier *= 1.35;
    if (temperatureC > 38) multiplier *= 0.8;

    const baseCount = Math.round(destination.capacity * 0.55 * multiplier);
    const predictedCount = Math.min(Math.round(baseCount), Math.round(destination.capacity * 1.15));
    const capacityPct = Math.round((predictedCount / destination.capacity) * 100);

    let riskLevel: RiskLevel = 'LOW';
    if (capacityPct >= 95) riskLevel = 'CRITICAL';
    else if (capacityPct >= 80) riskLevel = 'HIGH';
    else if (capacityPct >= 60) riskLevel = 'MODERATE';

    // Generate 6 hourly slots
    const hourlyCurve = [
      { time: '06:00', count: Math.round(predictedCount * 0.15), capacityPct: Math.round(capacityPct * 0.15) },
      { time: '09:00', count: Math.round(predictedCount * 0.45), capacityPct: Math.round(capacityPct * 0.45) },
      { time: '12:00', count: Math.round(predictedCount * 0.75), capacityPct: Math.round(capacityPct * 0.75) },
      { time: '15:00', count: Math.round(predictedCount * 0.95), capacityPct: Math.round(capacityPct * 0.95) },
      { time: '18:00', count: predictedCount, capacityPct },
      { time: '21:00', count: Math.round(predictedCount * 0.40), capacityPct: Math.round(capacityPct * 0.40) }
    ];

    let bestVisitingTime = '06:00 - 09:00 (Early Morning)';
    if (capacityPct > 80) {
      bestVisitingTime = '06:00 - 08:30 OR post 20:00';
    }

    let aiRecommendation = `Predicted capacity utilization is ${capacityPct}%. Risk level: ${riskLevel}.`;
    if (riskLevel === 'CRITICAL' || riskLevel === 'HIGH') {
      aiRecommendation += ` Overcrowding alert! Recommend AI rerouting to Hodka or Nirona.`;
    } else {
      aiRecommendation += ` Visitor traffic within safe carrying threshold.`;
    }

    return {
      destinationId: destination.id,
      destinationName: destination.name,
      forecastDate: dateStr,
      predictedVisitorCount: predictedCount,
      capacityUtilization: capacityPct,
      riskLevel,
      bestVisitingTime,
      aiRecommendation,
      hourlyCurve
    };
  }
}
