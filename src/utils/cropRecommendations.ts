import type { CropRecommendation, Farmer } from '../types';

export const CLIMATE_ZONES = [
  'Tropical',
  'Subtropical',
  'Temperate',
  'Continental',
  'Arid',
  'Semi-arid',
  'Mediterranean',
] as const;

export const SOIL_TYPES = [
  'Clay',
  'Sandy',
  'Loamy',
  'Silty',
  'Peaty',
  'Chalky',
] as const;

export const SEASONS = [
  'Spring (Mar-May)',
  'Summer (Jun-Aug)',
  'Autumn (Sep-Nov)',
  'Winter (Dec-Feb)',
] as const;

export interface CropRecommendationResult {
  recommendations: CropRecommendation[];
  conditionMatchCount: number;
  minimumRequiredBudget: number | null;
}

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
  {
    id: '6',
    name: 'Sorghum',
    variety: 'Grain Sorghum',
    plantingPeriod: 'May-June',
    harvestPeriod: 'September-October',
    expectedYield: 3800,
    profitability: 74,
    waterRequirement: 'Low',
    soilSuitability: ['Sandy', 'Loamy', 'Silty'],
    marketDemand: 'Medium',
    investmentPerHectare: 950,
    riskLevel: 'Low',
    climateZones: ['Arid', 'Semi-arid', 'Tropical', 'Subtropical'],
    suitableSeasons: ['Spring (Mar-May)', 'Summer (Jun-Aug)'],
  },
  {
    id: '7',
    name: 'Barley',
    variety: 'Winter Barley',
    plantingPeriod: 'October-December',
    harvestPeriod: 'May-June',
    expectedYield: 4400,
    profitability: 76,
    waterRequirement: 'Low',
    soilSuitability: ['Loamy', 'Chalky', 'Silty', 'Clay'],
    marketDemand: 'Medium',
    investmentPerHectare: 1050,
    riskLevel: 'Low',
    climateZones: ['Temperate', 'Continental', 'Mediterranean', 'Semi-arid'],
    suitableSeasons: ['Autumn (Sep-Nov)', 'Winter (Dec-Feb)'],
  },
  {
    id: '8',
    name: 'Chickpea',
    variety: 'Desi Chickpea',
    plantingPeriod: 'November-December',
    harvestPeriod: 'March-April',
    expectedYield: 1900,
    profitability: 81,
    waterRequirement: 'Low',
    soilSuitability: ['Sandy', 'Loamy', 'Chalky', 'Silty'],
    marketDemand: 'High',
    investmentPerHectare: 1100,
    riskLevel: 'Low',
    climateZones: ['Arid', 'Semi-arid', 'Mediterranean', 'Subtropical'],
    suitableSeasons: ['Autumn (Sep-Nov)', 'Winter (Dec-Feb)'],
  },
  {
    id: '9',
    name: 'Potato',
    variety: 'Russet Burbank',
    plantingPeriod: 'March-April',
    harvestPeriod: 'July-August',
    expectedYield: 22000,
    profitability: 84,
    waterRequirement: 'Medium',
    soilSuitability: ['Peaty', 'Loamy', 'Sandy', 'Silty'],
    marketDemand: 'High',
    investmentPerHectare: 2200,
    riskLevel: 'Medium',
    climateZones: ['Temperate', 'Continental', 'Mediterranean'],
    suitableSeasons: ['Spring (Mar-May)'],
  },
  {
    id: '10',
    name: 'Spinach',
    variety: 'Savoy Spinach',
    plantingPeriod: 'December-February',
    harvestPeriod: 'March-May',
    expectedYield: 12000,
    profitability: 83,
    waterRequirement: 'Medium',
    soilSuitability: ['Peaty', 'Loamy', 'Silty', 'Clay'],
    marketDemand: 'High',
    investmentPerHectare: 1400,
    riskLevel: 'Low',
    climateZones: ['Temperate', 'Mediterranean', 'Subtropical', 'Continental'],
    suitableSeasons: ['Autumn (Sep-Nov)', 'Winter (Dec-Feb)', 'Spring (Mar-May)'],
  },
  {
    id: '11',
    name: 'Millet',
    variety: 'Pearl Millet',
    plantingPeriod: 'June-July',
    harvestPeriod: 'September-October',
    expectedYield: 2400,
    profitability: 72,
    waterRequirement: 'Low',
    soilSuitability: ['Sandy', 'Silty', 'Chalky', 'Loamy'],
    marketDemand: 'Medium',
    investmentPerHectare: 850,
    riskLevel: 'Low',
    climateZones: ['Arid', 'Semi-arid', 'Tropical', 'Subtropical'],
    suitableSeasons: ['Summer (Jun-Aug)'],
  },
  {
    id: '12',
    name: 'Canola',
    variety: 'Winter Canola',
    plantingPeriod: 'September-November',
    harvestPeriod: 'June-July',
    expectedYield: 2800,
    profitability: 79,
    waterRequirement: 'Medium',
    soilSuitability: ['Chalky', 'Clay', 'Loamy', 'Silty'],
    marketDemand: 'High',
    investmentPerHectare: 1350,
    riskLevel: 'Medium',
    climateZones: ['Temperate', 'Continental', 'Mediterranean'],
    suitableSeasons: ['Autumn (Sep-Nov)', 'Winter (Dec-Feb)'],
  },
  {
    id: '13',
    name: 'Okra',
    variety: 'Clemson Spineless',
    plantingPeriod: 'April-June',
    harvestPeriod: 'July-September',
    expectedYield: 9500,
    profitability: 80,
    waterRequirement: 'Medium',
    soilSuitability: ['Peaty', 'Loamy', 'Sandy'],
    marketDemand: 'High',
    investmentPerHectare: 1300,
    riskLevel: 'Low',
    climateZones: ['Tropical', 'Subtropical', 'Arid', 'Semi-arid'],
    suitableSeasons: ['Spring (Mar-May)', 'Summer (Jun-Aug)'],
  },
  {
    id: '14',
    name: 'Kale',
    variety: 'Lacinato',
    plantingPeriod: 'November-January',
    harvestPeriod: 'February-April',
    expectedYield: 14000,
    profitability: 82,
    waterRequirement: 'Medium',
    soilSuitability: ['Peaty', 'Clay', 'Loamy', 'Chalky'],
    marketDemand: 'Medium',
    investmentPerHectare: 1250,
    riskLevel: 'Low',
    climateZones: ['Temperate', 'Continental', 'Mediterranean', 'Subtropical'],
    suitableSeasons: ['Winter (Dec-Feb)', 'Autumn (Sep-Nov)'],
  },
  {
    id: '15',
    name: 'Mustard',
    variety: 'Indian Mustard',
    plantingPeriod: 'November-December',
    harvestPeriod: 'February-March',
    expectedYield: 1800,
    profitability: 75,
    waterRequirement: 'Low',
    soilSuitability: ['Clay', 'Loamy', 'Silty', 'Sandy'],
    marketDemand: 'Medium',
    investmentPerHectare: 900,
    riskLevel: 'Low',
    climateZones: ['Tropical', 'Subtropical', 'Semi-arid'],
    suitableSeasons: ['Winter (Dec-Feb)', 'Autumn (Sep-Nov)'],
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

export const evaluateCropRecommendations = (
  landSize: number,
  landUnit: Farmer['landUnit'],
  climateZone: string,
  soilType: string,
  budget: number,
  season: string,
): CropRecommendationResult => {
  if (!Number.isFinite(landSize) || landSize <= 0 || !Number.isFinite(budget) || budget < 0) {
    return {
      recommendations: [],
      conditionMatchCount: 0,
      minimumRequiredBudget: null,
    };
  }

  const landSizeInHectares = landUnit === 'acres' ? landSize * 0.404686 : landSize;

  const conditionMatches = allCrops
    .filter((crop) => crop.soilSuitability.includes(soilType))
    .filter((crop) => crop.climateZones.includes(climateZone))
    .filter((crop) => crop.suitableSeasons.includes(season))
    .map((crop) => toRecommendation(crop, landSizeInHectares));

  const minimumRequiredBudget =
    conditionMatches.length > 0
      ? Math.min(...conditionMatches.map((crop) => crop.investmentRequired))
      : null;

  const recommendations = conditionMatches
    .filter((crop) => crop.investmentRequired <= budget)
    .sort((a, b) => b.profitability - a.profitability)
    .slice(0, 3);

  return {
    recommendations,
    conditionMatchCount: conditionMatches.length,
    minimumRequiredBudget,
  };
};

export const generateCropRecommendations = (
  landSize: number,
  landUnit: Farmer['landUnit'],
  climateZone: string,
  soilType: string,
  budget: number,
  season: string,
): CropRecommendation[] =>
  evaluateCropRecommendations(landSize, landUnit, climateZone, soilType, budget, season).recommendations;
