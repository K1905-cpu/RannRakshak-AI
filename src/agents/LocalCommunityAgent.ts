import { ArtisanExperience } from '../types';

export interface CommunityImpactSummary {
  totalRevenueGeneratedINR: number;
  artisanFamiliesSupported: number;
  craftsPreservedCount: number;
  womenEmpowermentPercent: number;
  topCraftHubs: string[];
}

export class LocalCommunityAgent {
  public static calculateImpact(selectedArtisans: ArtisanExperience[], travelerCount: number): CommunityImpactSummary {
    const totalRevenueGeneratedINR = selectedArtisans.reduce(
      (sum, art) => sum + (art.demoPriceINR * travelerCount), 0
    );

    const artisanFamiliesSupported = Math.max(selectedArtisans.length * 4, selectedArtisans.length > 0 ? 12 : 0);
    const craftsPreservedCount = new Set(selectedArtisans.map(a => a.craftType)).size;
    const womenEmpowermentPercent = selectedArtisans.some(a => a.badge.includes('Women')) ? 78 : 55;

    const topCraftHubs = Array.from(new Set(selectedArtisans.map(a => a.location)));

    return {
      totalRevenueGeneratedINR,
      artisanFamiliesSupported,
      craftsPreservedCount,
      womenEmpowermentPercent,
      topCraftHubs
    };
  }

  public static getRecommendedExperiences(
    allArtisans: ArtisanExperience[],
    travelStyle?: string
  ): ArtisanExperience[] {
    if (!travelStyle) return allArtisans;
    if (travelStyle === 'Culture' || travelStyle === 'Heritage') {
      return allArtisans.filter(a => a.sustainabilityScore >= 95);
    }
    return allArtisans;
  }
}
