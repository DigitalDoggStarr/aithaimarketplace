import React from 'react';
import { Search, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-purple-50 via-purple-100 to-indigo-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-700">Join 50,000+ AI Enthusiasts in Thailand</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
              Master AI in Thailand
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Discover the best AI tools, learn through expert tutorials, and connect with Thailand's thriving AI community. Your complete resource for AI integration and digital success.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search AI tools, tutorials, or topics..."
                className="pl-12 pr-4 py-6 text-lg rounded-full border-2 border-gray-200 focus:border-purple-400 shadow-lg"
              />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
              Explore AI Tools
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-gray-300 hover:border-purple-500 px-8 py-6 text-lg rounded-full hover:bg-purple-50 transition-all">
              Watch Tutorials
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">TRUSTED BY LEADING ORGANIZATIONS</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <span className="text-2xl font-bold text-gray-700">FutureSkill</span>
              <span className="text-2xl font-bold text-gray-700">AI Thai Gen</span>
              <span className="text-2xl font-bold text-gray-700">H-AI Academy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
