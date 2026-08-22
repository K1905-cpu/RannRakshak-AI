import { EcoZone } from '../types';

export const INITIAL_ECO_ZONES: EcoZone[] = [
  {
    id: 'white_rann_crust',
    name: 'White Rann Salt Crust Zone',
    sensitivityLevel: 'Extreme',
    visitorPressure: 92,
    environmentalRisk: 'CRITICAL',
    recommendedDailyLimit: 3500,
    currentDailyVisitors: 5460,
    status: 'CONTROLLED',
    waterCapacityScore: 32,
    wasteCapacityScore: 40,
    infrastructureScore: 55,
    aiRecommendation: 'Exceeding carrying threshold. Temporary access throttling recommended during sunset hours.'
  },
  {
    id: 'chhari_dhand',
    name: 'Chhari-Dhand Wetland Reserve',
    sensitivityLevel: 'Extreme',
    visitorPressure: 38,
    environmentalRisk: 'LOW',
    recommendedDailyLimit: 800,
    currentDailyVisitors: 290,
    status: 'OPEN',
    waterCapacityScore: 85,
    wasteCapacityScore: 92,
    infrastructureScore: 78,
    aiRecommendation: 'Safe capacity limit. Sanctuary for migratory Demoiselle Cranes & Flamingos. Eco-guided visits only.'
  },
  {
    id: 'banni_grasslands',
    name: 'Banni Pastoral Grassland Ecosystem',
    sensitivityLevel: 'High',
    visitorPressure: 45,
    environmentalRisk: 'MODERATE',
    recommendedDailyLimit: 2000,
    currentDailyVisitors: 1100,
    status: 'OPEN',
    waterCapacityScore: 68,
    wasteCapacityScore: 82,
    infrastructureScore: 70,
    aiRecommendation: 'Grassland grazing zones require vehicle speed restriction (Max 30km/h) to protect wildlife.'
  },
  {
    id: 'coastal_mandvi',
    name: 'Mandvi Coastal Wetland & Dunes',
    sensitivityLevel: 'Moderate',
    visitorPressure: 74,
    environmentalRisk: 'HIGH',
    recommendedDailyLimit: 4500,
    currentDailyVisitors: 5100,
    status: 'CONTROLLED',
    waterCapacityScore: 50,
    wasteCapacityScore: 48,
    infrastructureScore: 62,
    aiRecommendation: 'Single-use plastic restrictions enforced. High marine waste stress detected near beach resorts.'
  },
  {
    id: 'wildlife_habitat',
    name: 'Wild Ass & Desert Fauna Sanctuary Corridor',
    sensitivityLevel: 'Extreme',
    visitorPressure: 28,
    environmentalRisk: 'LOW',
    recommendedDailyLimit: 600,
    currentDailyVisitors: 180,
    status: 'RESTRICTED',
    waterCapacityScore: 90,
    wasteCapacityScore: 95,
    infrastructureScore: 85,
    aiRecommendation: 'Restricted corridor. Night safaris strictly prohibited to preserve nocturnal desert fauna.'
  }
];
