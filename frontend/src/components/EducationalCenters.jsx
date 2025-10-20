import React from 'react';
import { GraduationCap, Users, ExternalLink, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { educationalCenters } from '../mockData';

const EducationalCenters = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <GraduationCap className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">Partner Education Centers</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Learn from Thailand's Top AI Training Centers</h2>
          <p className="text-lg text-purple-100 max-w-2xl mx-auto">
            Connect with established education centers offering comprehensive AI courses, certifications, and hands-on training programs
          </p>
        </div>

        {/* Centers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {educationalCenters.map((center) => (
            <Card key={center.id} className="hover:shadow-xl transition-all group border-2 hover:border-blue-300 overflow-hidden">
              <CardContent className="p-6">
                {/* Logo */}
                <div className="mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100 group-hover:border-blue-200 transition-colors mx-auto">
                    <img 
                      src={center.logo} 
                      alt={center.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-bold text-lg text-gray-900 mb-2 text-center group-hover:text-blue-600 transition-colors">
                  {center.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 text-center line-clamp-3">{center.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-blue-50 rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Award className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-lg font-bold text-gray-900">{center.courses}</div>
                    <div className="text-xs text-gray-600">Courses</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-lg font-bold text-gray-900">{center.students}</div>
                    <div className="text-xs text-gray-600">Students</div>
                  </div>
                </div>

                {/* CTA */}
                <a href={center.link} target="_blank" rel="noopener noreferrer" className="block">
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white">
                    <span>Visit Center</span>
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnership CTA */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-100">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Are you an AI Education Center?</h3>
            <p className="text-gray-600 mb-6">
              Partner with AiThaiMarketPlace.xyz to reach thousands of AI learners across Thailand. Let's grow the AI community together!
            </p>
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white">
              Become a Partner
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationalCenters;
