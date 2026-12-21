import { describe, expect, it } from 'vitest';
import {
  FarmerContextManager,
  formatFarmerContextSummary,
  hasFarmerContext,
  sanitizeFarmerContext,
} from './farmerContext';

function createMemoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear() {
      data.clear();
    },
    getItem(key: string) {
      return data.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(data.keys())[index] ?? null;
    },
    removeItem(key: string) {
      data.delete(key);
    },
    setItem(key: string, value: string) {
      data.set(key, value);
    },
  };
}

describe('farmerContext helpers', () => {
  it('sanitizes whitespace, invalid numbers, and orphan land units', () => {
    const sanitized = sanitizeFarmerContext({
      landSize: 0,
      landUnit: 'acres',
      location: '  Tamil Nadu  ',
      soilType: '   ',
      climateZone: 'Tropical',
      budgetRange: -100,
      currentCrops: ' Rice, Pulses ',
      season: '',
    });

    expect(sanitized).toEqual({
      location: 'Tamil Nadu',
      climateZone: 'Tropical',
      currentCrops: 'Rice, Pulses',
    });
    expect(hasFarmerContext(sanitized)).toBe(true);
    expect(hasFarmerContext({})).toBe(false);
  });

  it('formats readable summary items for active fields', () => {
    const summary = formatFarmerContextSummary({
      landSize: 4,
      landUnit: 'hectares',
      climateZone: 'Temperate',
      soilType: 'Loamy',
      budgetRange: 3500,
    });

    expect(summary).toEqual([
      '4 hectares',
      'Temperate climate',
      'Loamy soil',
      'Budget: $3,500',
    ]);
  });

  it('persists, reloads, and clears farmer context safely', () => {
    const storage = createMemoryStorage();

    FarmerContextManager.save(
      {
        landSize: 2.5,
        landUnit: 'acres',
        soilType: 'Clay',
        budgetRange: 0,
      },
      storage,
    );

    expect(FarmerContextManager.load(storage)).toEqual({
      landSize: 2.5,
      landUnit: 'acres',
      soilType: 'Clay',
      budgetRange: 0,
    });

    FarmerContextManager.save({}, storage);
    expect(FarmerContextManager.load(storage)).toBeNull();

    storage.setItem('agrismart_farmer_context', '{invalid json');
    expect(FarmerContextManager.load(storage)).toBeNull();

    FarmerContextManager.save({ location: 'Iowa' }, storage);
    FarmerContextManager.clear(storage);
    expect(FarmerContextManager.load(storage)).toBeNull();
  });
});
