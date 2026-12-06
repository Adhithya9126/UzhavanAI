export interface Farmer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  landSize: number;
  landUnit: 'hectares' | 'acres';
  joinDate: string;
}

export interface CropRecommendation {
  id: string;
  name: string;
  variety: string;
  plantingPeriod: string;
  harvestPeriod: string;
  expectedYield: number;
  profitability: number;
  waterRequirement: 'Low' | 'Medium' | 'High';
  soilSuitability: string[];
  marketDemand: 'Low' | 'Medium' | 'High';
  investmentRequired: number;
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface FarmerContext {
  landSize?: number;
  landUnit?: Farmer['landUnit'];
  location?: string;
  soilType?: string;
  climateZone?: string;
  budgetRange?: number;
  currentCrops?: string;
  season?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  forecast: string;
}