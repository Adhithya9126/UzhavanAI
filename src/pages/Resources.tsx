import React, { useMemo, useState } from 'react';
import { BookOpen, Download, ExternalLink, Search, Video } from 'lucide-react';
import {
  RESOURCE_CATEGORIES,
  RESOURCE_LEVELS,
  RESOURCE_TYPES,
  countResources,
  filterResourceCategories,
  type ResourceLevel,
  type ResourceType,
} from '../utils/resourceCatalog';

const categoryIcons: Record<string, typeof BookOpen> = {
  'crop-management': BookOpen,
  'technology-tools': Video,
  'sustainable-practices': ExternalLink,
};

const Resources: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState<ResourceType | 'All'>('All');
  const [selectedLevel, setSelectedLevel] = useState<ResourceLevel | 'All'>('All');

  const totalCount = useMemo(() => countResources(RESOURCE_CATEGORIES), []);

  const filteredCategories = useMemo(
    () =>
      filterResourceCategories(RESOURCE_CATEGORIES, {
        query: searchQuery,
        categoryId: selectedCategory,
        type: selectedType,
        level: selectedLevel,
      }),
    [searchQuery, selectedCategory, selectedType, selectedLevel],
  );

  const visibleCount = useMemo(() => countResources(filteredCategories), [filteredCategories]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'all' ||
    selectedType !== 'All' ||
    selectedLevel !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedType('All');
    setSelectedLevel('All');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'PDF': return <Download className="h-4 w-4" aria-hidden="true" />;
      case 'Video': return <Video className="h-4 w-4" aria-hidden="true" />;
      case 'Tool': return <ExternalLink className="h-4 w-4" aria-hidden="true" />;
      default: return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Educational Resources</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expand your farming knowledge with our comprehensive collection of guides, videos, and tools
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-8 mb-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-3">Sample learning catalogue</h2>
            <p className="text-lg">
              These example topics are here to show how a resource library could be organized. Downloadable
              materials and external resource links are not connected in this demo.
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <section aria-label="Filter learning resources" className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <label htmlFor="resource-search" className="sr-only">
                Search learning resources
              </label>
              <Search
                className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="resource-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides, topics, or tools..."
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label htmlFor="resource-category" className="sr-only">
                Filter by topic category
              </label>
              <select
                id="resource-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="all">All categories</option>
                {RESOURCE_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>{category.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="resource-type" className="sr-only">
                Filter by format
              </label>
              <select
                id="resource-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as ResourceType | 'All')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="All">All formats</option>
                {RESOURCE_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="resource-level" className="sr-only">
                Filter by skill level
              </label>
              <select
                id="resource-level"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value as ResourceLevel | 'All')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="All">All levels</option>
                {RESOURCE_LEVELS.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600">
            <span>
              Showing {visibleCount} of {totalCount} sample topics
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-medium text-green-700 hover:text-green-800 underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </section>

        {/* Resource Categories */}
        {filteredCategories.length > 0 ? (
          <div className="space-y-12">
            {filteredCategories.map((category) => {
              const CategoryIcon = categoryIcons[category.id] ?? BookOpen;
              return (
                <div key={category.id} className="bg-white rounded-xl shadow-lg p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <CategoryIcon className="h-6 w-6 text-green-600" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl font-semibold text-gray-900">{category.title}</h2>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {category.resources.map((resource) => (
                      <article key={resource.title} className="border border-gray-200 rounded-lg p-4 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center text-gray-600">
                              {getTypeIcon(resource.type)}
                              <span className="ml-2 text-sm">{resource.type}</span>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(resource.level)}`}>
                              {resource.level}
                            </span>
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-2">{resource.title}</h3>
                          <p className="text-sm text-gray-600 mb-3 leading-relaxed">{resource.description}</p>
                        </div>
                        <p className="text-xs font-medium text-gray-500">Resource link coming soon</p>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-gray-700 font-medium mb-2">No sample topics match your current filters.</p>
            <p className="text-sm text-gray-500 mb-4">Try clearing the search query or switching format/level.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
              Show all topics
            </button>
          </div>
        )}

        {/* Quick Links */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Access Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Farming Calendar</h3>
              <p className="text-gray-600 text-sm mb-4">Interactive planting and harvesting calendar</p>
              <p className="text-sm font-medium text-gray-500">Tool not available in this demo</p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-yellow-600" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Video Library</h3>
              <p className="text-gray-600 text-sm mb-4">Farming how-to videos and demonstrations</p>
              <p className="text-sm font-medium text-gray-500">Library not available in this demo</p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-8 w-8 text-green-600" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Resource Library</h3>
              <p className="text-gray-600 text-sm mb-4">Downloadable guides and templates</p>
              <p className="text-sm font-medium text-gray-500">Downloads not available in this demo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;