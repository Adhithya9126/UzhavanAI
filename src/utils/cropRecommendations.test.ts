import { describe, expect, it } from 'vitest';
import { generateCropRecommendations } from './cropRecommendations';

describe('generateCropRecommendations', () => {
  it('filters suggestions by climate, soil, season, and total budget', () => {
    const recommendations = generateCropRecommendations(
      2,
      'hectares',
      'Tropical',
      'Clay',
      4000,
      'Summer (Jun-Aug)',
    );

    expect(recommendations.map((crop) => crop.name)).toEqual(['Cotton', 'Rice']);
  });

  it('converts acres before calculating the total investment', () => {
    const recommendations = generateCropRecommendations(
      4,
      'acres',
      'Tropical',
      'Loamy',
      4100,
      'Spring (Mar-May)',
    );
    const tomato = recommendations.find((crop) => crop.name === 'Tomato');

    expect(tomato?.investmentRequired).toBe(4047);
    expect(
      generateCropRecommendations(4, 'acres', 'Tropical', 'Loamy', 4000, 'Spring (Mar-May)')
        .some((crop) => crop.name === 'Tomato'),
    ).toBe(false);
  });

  it('returns no suggestions for invalid farm sizes or budgets', () => {
    expect(generateCropRecommendations(0, 'hectares', 'Tropical', 'Clay', 5000, 'Summer (Jun-Aug)')).toEqual([]);
    expect(generateCropRecommendations(2, 'hectares', 'Tropical', 'Clay', -1, 'Summer (Jun-Aug)')).toEqual([]);
  });
});
