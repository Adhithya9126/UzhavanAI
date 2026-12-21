export type ResourceType = 'PDF' | 'Video' | 'Article' | 'Tool';
export type ResourceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LearningResource {
  title: string;
  type: ResourceType;
  level: ResourceLevel;
  description: string;
}

export interface ResourceCategory {
  id: string;
  title: string;
  resources: LearningResource[];
}

export interface ResourceFilters {
  query?: string;
  categoryId?: string;
  type?: ResourceType | 'All';
  level?: ResourceLevel | 'All';
}

export const RESOURCE_TYPES: readonly ResourceType[] = ['PDF', 'Video', 'Article', 'Tool'];
export const RESOURCE_LEVELS: readonly ResourceLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  {
    id: 'crop-management',
    title: 'Crop Management',
    resources: [
      {
        title: 'Complete Guide to Crop Rotation',
        type: 'PDF',
        level: 'Beginner',
        description: 'Plan seasonal rotations to maintain soil nutrients and reduce pest carryover.',
      },
      {
        title: 'Soil Health Assessment Techniques',
        type: 'Video',
        level: 'Intermediate',
        description: 'Evaluate soil structure, drainage, and organic matter with simple field checks.',
      },
      {
        title: 'Integrated Pest Management',
        type: 'Article',
        level: 'Advanced',
        description: 'Monitor pest thresholds and combine biological, cultural, and targeted controls.',
      },
      {
        title: 'Seasonal Planting Calendar',
        type: 'Tool',
        level: 'Beginner',
        description: 'Map local frost windows and rainfall patterns to planting and harvest dates.',
      },
    ],
  },
  {
    id: 'technology-tools',
    title: 'Technology & Tools',
    resources: [
      {
        title: 'Introduction to Precision Agriculture',
        type: 'Video',
        level: 'Beginner',
        description: 'Understand how soil sensors, field maps, and targeted inputs cut waste.',
      },
      {
        title: 'GPS Technology in Farming',
        type: 'Article',
        level: 'Intermediate',
        description: 'Compare guidance systems for reducing overlap during planting and spraying.',
      },
      {
        title: 'Drone Applications in Agriculture',
        type: 'PDF',
        level: 'Advanced',
        description: 'Review aerial scouting workflows for crop stress, irrigation, and stand counts.',
      },
      {
        title: 'Farm Management Software Guide',
        type: 'Tool',
        level: 'Intermediate',
        description: 'Organize field logs, input expenses, and harvest records in one place.',
      },
    ],
  },
  {
    id: 'sustainable-practices',
    title: 'Sustainable Practices',
    resources: [
      {
        title: 'Water Conservation Techniques',
        type: 'PDF',
        level: 'Beginner',
        description: 'Reduce evaporation and runoff with mulching, scheduling, and drip irrigation.',
      },
      {
        title: 'Organic Farming Principles',
        type: 'Video',
        level: 'Intermediate',
        description: 'Build fertility with compost, cover crops, and non-synthetic crop protection.',
      },
      {
        title: 'Carbon Farming Strategies',
        type: 'Article',
        level: 'Advanced',
        description: 'Explore reduced tillage, agroforestry, and residue management practices.',
      },
      {
        title: 'Renewable Energy for Farms',
        type: 'Tool',
        level: 'Advanced',
        description: 'Estimate solar pumping and off-grid power options for rural operations.',
      },
    ],
  },
];

export const countResources = (categories: readonly ResourceCategory[]): number =>
  categories.reduce((total, category) => total + category.resources.length, 0);

export const filterResourceCategories = (
  categories: readonly ResourceCategory[],
  filters: ResourceFilters,
): ResourceCategory[] => {
  const normalizedQuery = filters.query?.trim().toLowerCase() ?? '';
  const selectedCategory = filters.categoryId && filters.categoryId !== 'all' ? filters.categoryId : null;
  const selectedType = filters.type && filters.type !== 'All' ? filters.type : null;
  const selectedLevel = filters.level && filters.level !== 'All' ? filters.level : null;

  return categories
    .filter((category) => !selectedCategory || category.id === selectedCategory)
    .map((category) => {
      const categoryMatchesQuery =
        normalizedQuery.length > 0 && category.title.toLowerCase().includes(normalizedQuery);

      const matchingResources = category.resources.filter((resource) => {
        if (selectedType && resource.type !== selectedType) {
          return false;
        }
        if (selectedLevel && resource.level !== selectedLevel) {
          return false;
        }
        if (!normalizedQuery || categoryMatchesQuery) {
          return true;
        }

        return (
          resource.title.toLowerCase().includes(normalizedQuery) ||
          resource.description.toLowerCase().includes(normalizedQuery) ||
          resource.type.toLowerCase().includes(normalizedQuery) ||
          resource.level.toLowerCase().includes(normalizedQuery)
        );
      });

      return {
        ...category,
        resources: matchingResources,
      };
    })
    .filter((category) => category.resources.length > 0);
};
