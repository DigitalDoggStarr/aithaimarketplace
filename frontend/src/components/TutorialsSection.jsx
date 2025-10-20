import React from 'react';
import { Play, Clock, Eye, Lock, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { tutorials } from '../mockData';

const TutorialsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
            <Play className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Video Tutorials</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Learn AI from Expert Tutorials</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch comprehensive video guides on our YouTube channel @AIThaiCoFounder and master AI tools step-by-step
          </p>
        </div>

        {/* Tutorials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {tutorials.map((tutorial) => (
            <Card key={tutorial.id} className="overflow-hidden hover:shadow-xl transition-all group border-2 hover:border-purple-300">
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-gray-200">
                <img 
                  src={tutorial.thumbnail} 
                  alt={tutorial.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                    <Play className="w-8 h-8 text-purple-600 ml-1" />
                  </div>
                </div>
                {/* Duration Badge */}
                <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{tutorial.duration}</span>
                </div>
                {/* Free/Premium Badge */}
                {tutorial.isFree ? (
                  <div className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded font-medium">
                    FREE
                  </div>
                ) : (
                  <div className="absolute top-3 left-3 bg-purple-500 text-white text-xs px-2 py-1 rounded font-medium flex items-center space-x-1">
                    <Lock className="w-3 h-3" />
                    <span>MEMBER</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <CardContent className="p-4">
                <div className="mb-2">
                  <Badge variant="outline" className="text-xs mb-2">{tutorial.category}</Badge>
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                    {tutorial.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{tutorial.description}</p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Eye className="w-4 h-4" />
                    <span className="text-xs">{tutorial.views} views</span>
                  </div>
                  <Button size="sm" variant="ghost" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50">
                    Watch Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* YouTube Channel CTA */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 rounded-2xl p-8 text-center text-white">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-3">Subscribe to @AIThaiCoFounder</h3>
            <p className="text-purple-50 mb-6">
              Get weekly AI tutorials, tips, and insights delivered directly to your feed. Join our growing community of AI learners in Thailand!
            </p>
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 shadow-lg">
              <Play className="w-5 h-5 mr-2" />
              Subscribe on YouTube
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TutorialsSection;
