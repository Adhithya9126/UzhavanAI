import type { Farmer, FarmerContext } from '../types';

const FARMER_CONTEXT_STORAGE_KEY = 'agrismart_farmer_context';

const isValidLandUnit = (value: unknown): value is Farmer['landUnit'] =>
  value === 'hectares' || value === 'acres';

const trimOptionalText = (value: unknown): string | undefined => {
  if (typeof value !== 'string') {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
};

const resolveStorage = (storage?: Storage | null): Storage | null => {
  if (storage !== undefined) {
    return storage;
  }

  return typeof sessionStorage !== 'undefined' ? sessionStorage : null;
};

export const sanitizeFarmerContext = (context: FarmerContext): FarmerContext => {
  const sanitized: FarmerContext = {};

  if (typeof context.landSize === 'number' && Number.isFinite(context.landSize) && context.landSize > 0) {
    sanitized.landSize = context.landSize;
    if (isValidLandUnit(context.landUnit)) {
      sanitized.landUnit = context.landUnit;
    }
  }

  const location = trimOptionalText(context.location);
  if (location) sanitized.location = location;

  const soilType = trimOptionalText(context.soilType);
  if (soilType) sanitized.soilType = soilType;

  const climateZone = trimOptionalText(context.climateZone);
  if (climateZone) sanitized.climateZone = climateZone;

  if (
    typeof context.budgetRange === 'number' &&
    Number.isFinite(context.budgetRange) &&
    context.budgetRange >= 0
  ) {
    sanitized.budgetRange = context.budgetRange;
  }

  const currentCrops = trimOptionalText(context.currentCrops);
  if (currentCrops) sanitized.currentCrops = currentCrops;

  const season = trimOptionalText(context.season);
  if (season) sanitized.season = season;

  return sanitized;
};

export const hasFarmerContext = (context?: FarmerContext | null): boolean => {
  if (!context) {
    return false;
  }

  const sanitized = sanitizeFarmerContext(context);
  return Object.keys(sanitized).length > 0;
};

export const formatFarmerContextSummary = (context: FarmerContext): string[] => {
  const sanitized = sanitizeFarmerContext(context);
  const items: string[] = [];

  if (sanitized.landSize !== undefined) {
    items.push(sanitized.landUnit ? `${sanitized.landSize} ${sanitized.landUnit}` : `${sanitized.landSize}`);
  }
  if (sanitized.location) items.push(sanitized.location);
  if (sanitized.climateZone) items.push(`${sanitized.climateZone} climate`);
  if (sanitized.soilType) items.push(`${sanitized.soilType} soil`);
  if (sanitized.season) items.push(sanitized.season);
  if (sanitized.budgetRange !== undefined) items.push(`Budget: $${sanitized.budgetRange.toLocaleString()}`);
  if (sanitized.currentCrops) items.push(`Crops: ${sanitized.currentCrops}`);

  return items;
};

export class FarmerContextManager {
  static save(context: FarmerContext, storage?: Storage | null): FarmerContext {
    const sanitized = sanitizeFarmerContext(context);
    const target = resolveStorage(storage);

    if (target) {
      if (hasFarmerContext(sanitized)) {
        target.setItem(FARMER_CONTEXT_STORAGE_KEY, JSON.stringify(sanitized));
      } else {
        target.removeItem(FARMER_CONTEXT_STORAGE_KEY);
      }
    }

    return sanitized;
  }

  static load(storage?: Storage | null): FarmerContext | null {
    const target = resolveStorage(storage);
    if (!target) {
      return null;
    }

    const raw = target.getItem(FARMER_CONTEXT_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return null;
      }

      const sanitized = sanitizeFarmerContext(parsed as FarmerContext);
      return hasFarmerContext(sanitized) ? sanitized : null;
    } catch {
      return null;
    }
  }

  static clear(storage?: Storage | null): void {
    resolveStorage(storage)?.removeItem(FARMER_CONTEXT_STORAGE_KEY);
  }
}
