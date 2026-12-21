import { describe, expect, it } from 'vitest';
import {
  RESOURCE_CATEGORIES,
  countResources,
  filterResourceCategories,
} from './resourceCatalog';

describe('resourceCatalog', () => {
  it('returns all 12 sample resources when no filters are active', () => {
    const filtered = filterResourceCategories(RESOURCE_CATEGORIES, {});

    expect(filtered).toHaveLength(3);
    expect(countResources(filtered)).toBe(12);
  });

  it('filters case-insensitively across titles and descriptions', () => {
    const filtered = filterResourceCategories(RESOURCE_CATEGORIES, { query: 'irrigation' });

    expect(countResources(filtered)).toBe(2);
    expect(
      filtered.flatMap((category) => category.resources.map((resource) => resource.title)),
    ).toEqual([
      'Drone Applications in Agriculture',
      'Water Conservation Techniques',
    ]);
  });

  it('combines category, type, and level filters and drops empty categories', () => {
    const filtered = filterResourceCategories(RESOURCE_CATEGORIES, {
      categoryId: 'sustainable-practices',
      type: 'Tool',
      level: 'Advanced',
    });

    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe('Sustainable Practices');
    expect(filtered[0].resources.map((resource) => resource.title)).toEqual([
      'Renewable Energy for Farms',
    ]);
  });

  it('returns an empty list when no resource satisfies all filters', () => {
    const filtered = filterResourceCategories(RESOURCE_CATEGORIES, {
      query: 'nonexistent-topic',
    });

    expect(filtered).toEqual([]);
    expect(countResources(filtered)).toBe(0);
  });
});
