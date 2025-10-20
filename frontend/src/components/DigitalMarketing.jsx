import React from 'react';
import { TrendingUp, Link, Share2, ShoppingCart, Users, Package, GraduationCap, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { digitalMarketingTopics } from '../mockData';

const iconMap = {
  Link: Link,
  Share2: Share2,
  ShoppingCart: ShoppingCart,
  Users: Users,
  Package: Package,
  GraduationCap: GraduationCap
};

const DigitalMarketing = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Make Money Online</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Digital Marketing & Making Money with AI</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Learn how to leverage AI tools for digital marketing success. From affiliate marketing to creating digital products, discover proven strategies to earn income online.
          </p>
        </div>

        {/* Topics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {digitalMarketingTopics.map((topic) => {
            const IconComponent = iconMap[topic.icon];
            return (
              <Card key={topic.id} className="hover:shadow-xl transition-all group border-2 hover:border-purple-300 cursor-pointer">
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
                  </div>

                  {/* Content */}
                  <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{topic.description}</p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{topic.articles} articles</span>
                    <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 group-hover:translate-x-1 transition-transform">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Featured Content CTA */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 rounded-2xl p-10 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-3xl font-bold mb-4">Complete the Loop: Learn. Apply. Earn.</h3>
            <p className="text-purple-50 text-lg mb-6">
              Understanding AI tools is just the beginning. Learn HOW to use them for your chosen digital marketing method and start earning an income. We provide the complete picture - from learning about products to implementing them for profit.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 shadow-lg">
                Start Learning
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-purple-600">
                View All Topics
              </Button>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white opacity-10 rounded-full"></div>
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-white opacity-5 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default DigitalMarketing;
