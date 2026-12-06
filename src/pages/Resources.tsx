import React from 'react';
import { BookOpen, Video, Download, ExternalLink } from 'lucide-react';

const Resources: React.FC = () => {
  const categories = [
    {
      title: "Crop Management",
      icon: BookOpen,
      resources: [
        { title: "Complete Guide to Crop Rotation", type: "PDF", level: "Beginner" },
        { title: "Soil Health Assessment Techniques", type: "Video", level: "Intermediate" },
        { title: "Integrated Pest Management", type: "Article", level: "Advanced" },
        { title: "Seasonal Planting Calendar", type: "Tool", level: "Beginner" }
      ]
    },
    {
      title: "Technology & Tools",
      icon: Video,
      resources: [
        { title: "Introduction to Precision Agriculture", type: "Video", level: "Beginner" },
        { title: "GPS Technology in Farming", type: "Article", level: "Intermediate" },
        { title: "Drone Applications in Agriculture", type: "PDF", level: "Advanced" },
        { title: "Farm Management Software Guide", type: "Tool", level: "Intermediate" }
      ]
    },
    {
      title: "Sustainable Practices",
      icon: ExternalLink,
      resources: [
        { title: "Water Conservation Techniques", type: "PDF", level: "Beginner" },
        { title: "Organic Farming Principles", type: "Video", level: "Intermediate" },
        { title: "Carbon Farming Strategies", type: "Article", level: "Advanced" },
        { title: "Renewable Energy for Farms", type: "Tool", level: "Advanced" }
      ]
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'PDF': return <Download className="h-4 w-4" />;
      case 'Video': return <Video className="h-4 w-4" />;
      case 'Tool': return <ExternalLink className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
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

        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-8 mb-12">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">Sample learning catalogue</h2>
            <p className="text-lg mb-6">
              These example topics are here to show how a resource library could be organized. Downloadable
              materials and external resource links are not connected in this demo.
            </p>
          </div>
        </div>

        {/* Resource Categories */}
        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.title} className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <category.icon className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-900">{category.title}</h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.resources.map((resource) => (
                  <article key={resource.title} className="border border-gray-200 rounded-lg p-4">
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
                    <p className="text-sm font-medium text-gray-500">Resource link coming soon</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Access Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Farming Calendar</h3>
              <p className="text-gray-600 text-sm mb-4">Interactive planting and harvesting calendar</p>
              <p className="text-sm font-medium text-gray-500">Tool not available in this demo</p>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Video Library</h3>
              <p className="text-gray-600 text-sm mb-4">Farming how-to videos and demonstrations</p>
              <p className="text-sm font-medium text-gray-500">Library not available in this demo</p>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-8 w-8 text-green-600" />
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