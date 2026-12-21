import { describe, expect, it } from 'vitest';
import {
  CLIMATE_ZONES,
  SEASONS,
  SOIL_TYPES,
  evaluateCropRecommendations,
  generateCropRecommendations,
} from './cropRecommendations';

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

  it('covers every offered climate zone, soil type, and season in the catalog', () => {
    const hasMatchFor = (predicate: (climate: string, soil: string, season: string) => boolean) =>
      CLIMATE_ZONES.some((climate) =>
        SOIL_TYPES.some((soil) =>
          SEASONS.some(
            (season) =>
              predicate(climate, soil, season) &&
              generateCropRecommendations(1, 'hectares', climate, soil, 50000, season).length > 0,
          ),
        ),
      );

    for (const climate of CLIMATE_ZONES) {
      expect(hasMatchFor((c) => c === climate)).toBe(true);
    }

    for (const soil of SOIL_TYPES) {
      expect(hasMatchFor((_c, s) => s === soil)).toBe(true);
    }

    for (const season of SEASONS) {
      expect(hasMatchFor((_c, _s, se) => se === season)).toBe(true);
    }
  });
});

describe('evaluateCropRecommendations', () => {
  it('reports matching count and minimum required budget when budget is too low', () => {
    const result = evaluateCropRecommendations(
      2,
      'hectares',
      'Tropical',
      'Clay',
      2500,
      'Summer (Jun-Aug)',
    );

    expect(result.recommendations).toEqual([]);
    expect(result.conditionMatchCount).toBe(2);
    expect(result.minimumRequiredBudget).toBe(3000);
  });

  it('reports null minimum budget when no crops match environmental conditions', () => {
    const result = evaluateCropRecommendations(
      2,
      'hectares',
      'Arid',
      'Peaty',
      10000,
      'Winter (Dec-Feb)',
    );

    expect(result.recommendations).toEqual([]);
    expect(result.conditionMatchCount).toBe(0);
    expect(result.minimumRequiredBudget).toBeNull();
  });
});
