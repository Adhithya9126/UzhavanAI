import type { CropRecommendation, Farmer } from '../types';

interface CropProfile extends Omit<CropRecommendation, 'investmentRequired'> {
  investmentPerHectare: number;
  climateZones: string[];
  suitableSeasons: string[];
}

const allCrops: CropProfile[] = [
  {
    id: '1',
    name: 'Rice',
    variety: 'Basmati',
    plantingPeriod: 'June-July',
    harvestPeriod: 'October-November',
    expectedYield: 3500,
    profitability: 85,
    waterRequirement: 'High',
    soilSuitability: ['Clay', 'Loamy'],
    marketDemand: 'High',
    investmentPerHectare: 1500,
    riskLevel: 'Low',
    climateZones: ['Tropical', 'Subtropical'],
    suitableSeasons: ['Summer (Jun-Aug)'],
  },
  {
    id: '2',
    name: 'Wheat',
    variety: 'Hard Red Winter',
    plantingPeriod: 'October-November',
    harvestPeriod: 'April-May',
    expectedYield: 4200,
    profitability: 78,
    waterRequirement: 'Medium',
    soilSuitability: ['Loamy', 'Clay'],
    marketDemand: 'High',
    investmentPerHectare: 1200,
    riskLevel: 'Low',
    climateZones: ['Temperate', 'Continental'],
    suitableSeasons: ['Autumn (Sep-Nov)'],
  },
  {
    id: '3',
    name: 'Tomato',
    variety: 'Hybrid',
    plantingPeriod: 'March-April',
    harvestPeriod: 'June-August',
    expectedYield: 25000,
    profitability: 92,
    waterRequirement: 'Medium',
    soilSuitability: ['Loamy', 'Sandy'],
    marketDemand: 'High',
    investmentPerHectare: 2500,
    riskLevel: 'Medium',
    climateZones: ['Tropical', 'Subtropical', 'Temperate', 'Continental', 'Mediterranean'],
    suitableSeasons: ['Spring (Mar-May)'],
  },
  {
    id: '4',
    name: 'Corn',
    variety: 'Sweet Corn',
    plantingPeriod: 'April-May',
    harvestPeriod: 'August-September',
    expectedYield: 8500,
    profitability: 75,
    waterRequirement: 'Medium',
    soilSuitability: ['Loamy', 'Sandy'],
    marketDemand: 'Medium',
    investmentPerHectare: 1800,
    riskLevel: 'Low',
    climateZones: ['Tropical', 'Subtropical', 'Temperate', 'Continental'],
    suitableSeasons: ['Spring (Mar-May)'],
  },
  {
    id: '5',
    name: 'Cotton',
    variety: 'Bt Cotton',
    plantingPeriod: 'May-June',
    harvestPeriod: 'October-December',
    expectedYield: 2200,
    profitability: 88,
    waterRequirement: 'High',
    soilSuitability: ['Clay', 'Sandy'],
    marketDemand: 'High',
    investmentPerHectare: 2000,
    riskLevel: 'Medium',
    climateZones: ['Tropical', 'Subtropical', 'Arid', 'Semi-arid'],
    suitableSeasons: ['Summer (Jun-Aug)'],
  },
];

const toRecommendation = (crop: CropProfile, landSizeInHectares: number): CropRecommendation => ({
  id: crop.id,
  name: crop.name,
  variety: crop.variety,
  plantingPeriod: crop.plantingPeriod,
  harvestPeriod: crop.harvestPeriod,
  expectedYield: crop.expectedYield,
  profitability: crop.profitability,
  waterRequirement: crop.waterRequirement,
  soilSuitability: crop.soilSuitability,
  marketDemand: crop.marketDemand,
  investmentRequired: Math.round(crop.investmentPerHectare * landSizeInHectares),
  riskLevel: crop.riskLevel,
});

export const generateCropRecommendations = (
  landSize: number,
  landUnit: Farmer['landUnit'],
  climateZone: string,
  soilType: string,
  budget: number,
  season: string,
): CropRecommendation[] => {
  if (!Number.isFinite(landSize) || landSize <= 0 || !Number.isFinite(budget) || budget < 0) {
    return [];
  }

  const landSizeInHectares = landUnit === 'acres' ? landSize * 0.404686 : landSize;

  return allCrops
    .filter((crop) => crop.soilSuitability.includes(soilType))
    .filter((crop) => crop.climateZones.includes(climateZone))
    .filter((crop) => crop.suitableSeasons.includes(season))
    .map((crop) => toRecommendation(crop, landSizeInHectares))
    .filter((crop) => crop.investmentRequired <= budget)
    .sort((a, b) => b.profitability - a.profitability)
    .slice(0, 3);
};
