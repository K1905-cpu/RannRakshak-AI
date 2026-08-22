import { Destination, ArtisanExperience, ItineraryPlan, ItineraryItem, AlternativeSuggestion } from '../types';

export class SustainableItineraryAgent {
  public static generatePlan(
    destinations: Destination[],
    artisans: ArtisanExperience[],
    travelersCount: number,
    durationDays: number,
    budgetTier: 'Economy' | 'Balanced' | 'Luxury Eco',
    travelStyle: 'Nature' | 'Culture' | 'Adventure' | 'Family' | 'Photography' | 'Heritage'
  ): ItineraryPlan {
    const items: ItineraryItem[] = [];

    // Filter low-crowd destinations first
    const sortedDestinations = [...destinations].sort((a, b) => a.currentTouristLoad - b.currentTouristLoad);

    // Dhordo check for alternatives
    const dhordo = destinations.find(d => d.id === 'dhordo');
    const hodka = destinations.find(d => d.id === 'hodka');
    const nirona = destinations.find(d => d.id === 'nirona');
    const khavda = destinations.find(d => d.id === 'khavda');

    for (let day = 1; day <= durationDays; day++) {
      if (day === 1) {
        // Morning: Nirona (Crafts)
        const nironaArtisan = artisans.find(a => a.destinationId === 'nirona');
        items.push({
          id: `item-${day}-1`,
          day,
          timeSlot: '09:00 - 11:30',
          destinationId: 'nirona',
          destinationName: 'Nirona Crafts Village',
          activityTitle: 'Rogan Art & Copper Bell Artisan Workshop',
          activityType: 'Cultural Workshop',
          isEcoAlternative: true,
          ecoScoreImpact: +12,
          artisanId: nironaArtisan?.id
        });

        // Afternoon: Hodka Village
        const hodkaArtisan = artisans.find(a => a.destinationId === 'hodka');
        items.push({
          id: `item-${day}-2`,
          day,
          timeSlot: '13:00 - 16:00',
          destinationId: 'hodka',
          destinationName: 'Hodka Village',
          activityTitle: 'Mud Mirror Art (Lippan) & Bajra Lunch',
          activityType: 'Artisan Visit',
          isEcoAlternative: true,
          ecoScoreImpact: +15,
          artisanId: hodkaArtisan?.id
        });

        // Sunset: White Rann (Dhordo off-peak)
        items.push({
          id: `item-${day}-3`,
          day,
          timeSlot: '17:00 - 19:30',
          destinationId: 'dhordo',
          destinationName: 'Dhordo (White Rann)',
          activityTitle: 'Sunset over Salt Desert Expanse',
          activityType: 'Sightseeing',
          isEcoAlternative: false,
          ecoScoreImpact: +5
        });
      } else if (day === 2) {
        // Morning: Khavda
        items.push({
          id: `item-${day}-1`,
          day,
          timeSlot: '08:30 - 11:30',
          destinationId: 'khavda',
          destinationName: 'Khavda',
          activityTitle: 'Ajrakh Block Printing & Pottery',
          activityType: 'Cultural Workshop',
          isEcoAlternative: true,
          ecoScoreImpact: +14
        });

        // Afternoon: Kala Dungar
        items.push({
          id: `item-${day}-2`,
          day,
          timeSlot: '14:00 - 17:00',
          destinationId: 'kala_dungar',
          destinationName: 'Kala Dungar (Black Hill)',
          activityTitle: 'Panoramic Vista & Dattatreya Temple',
          activityType: 'Sightseeing',
          isEcoAlternative: false,
          ecoScoreImpact: +8
        });
      } else {
        // Day 3+: Heritage / Coastal
        items.push({
          id: `item-${day}-1`,
          day,
          timeSlot: '09:00 - 13:00',
          destinationId: 'dholavira',
          destinationName: 'Dholavira UNESCO Site',
          activityTitle: 'Indus Valley Civilization Ancient Reservoirs',
          activityType: 'Nature Walk',
          isEcoAlternative: true,
          ecoScoreImpact: +18
        });
      }
    }

    // Calculate Scores
    const crowdAvoidanceScore = 92;
    const communityBenefitScore = 96;
    const waterConsciousnessScore = 88;
    const totalEcoScore = Math.round(
      (crowdAvoidanceScore * 0.4) + 
      (communityBenefitScore * 0.4) + 
      (waterConsciousnessScore * 0.2)
    );

    // Smart Alternative Suggestions
    const alternativeSuggestions: AlternativeSuggestion[] = [
      {
        originalDestinationId: 'dhordo',
        originalDestinationName: 'Dhordo (White Rann Hub)',
        originalLoad: dhordo ? dhordo.currentTouristLoad : 91,
        suggestedDestinationId: 'hodka',
        suggestedDestinationName: 'Hodka Village',
        suggestedLoad: hodka ? hodka.currentTouristLoad : 42,
        suggestedEcoScore: 94,
        reasons: [
          'Dhordo is experiencing peak 91% capacity pressure.',
          'Hodka is at only 42% capacity with superior eco accommodation.',
          'Hodka directly empowers local Meghwal artisan women collectives.',
          'Rerouting reduces overall travel carbon footprint by 14km.'
        ]
      },
      {
        originalDestinationId: 'kala_dungar',
        originalDestinationName: 'Kala Dungar',
        originalLoad: 84,
        suggestedDestinationId: 'nirona',
        suggestedDestinationName: 'Nirona Crafts Village',
        suggestedLoad: nirona ? nirona.currentTouristLoad : 29,
        suggestedEcoScore: 96,
        reasons: [
          'Kala Dungar hill access road is congested.',
          'Nirona features world-exclusive Rogan Art & copper bell crafters.',
          '100% of workshop fees go directly to traditional artisan families.'
        ]
      }
    ];

    return {
      id: `plan-${Date.now()}`,
      travelersCount,
      durationDays,
      budgetTier,
      travelStyle,
      totalEcoScore,
      crowdAvoidanceScore,
      communityBenefitScore,
      waterConsciousnessScore,
      items,
      alternativeSuggestions
    };
  }
}
