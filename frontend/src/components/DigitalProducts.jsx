import React from 'react';
import { Package, Download, DollarSign, Tag } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { digitalProducts } from '../mockData';

const DigitalProducts = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Package className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">Digital Products</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Premium AI Resources & Templates</h2>
          <p className="text-lg text-purple-100 max-w-2xl mx-auto">
            Access our exclusive collection of AI prompts, guides, and toolkits to accelerate your AI journey
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {digitalProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-2xl transition-all group border-2 hover:border-purple-300">
              {/* Product Image */}
              <div className="relative aspect-video overflow-hidden bg-gray-200">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Discount Badge */}
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                  <Tag className="w-3 h-3" />
                  <span>SALE</span>
                </div>
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {product.category}
                </div>
              </div>

              <CardContent className="p-6">
                {/* Product Name */}
                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>

                {/* Downloads */}
                <div className="flex items-center space-x-2 text-gray-500 mb-4">
                  <Download className="w-4 h-4" />
                  <span className="text-sm">{product.downloads} downloads</span>
                </div>

                {/* Pricing */}
                <div className="flex items-baseline space-x-2 mb-4">
                  <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                  <span className="text-lg text-gray-400 line-through">{product.originalPrice}</span>
                  <Badge className="bg-red-100 text-red-700">
                    {Math.round((1 - parseInt(product.price.replace(/[^0-9]/g, '')) / parseInt(product.originalPrice.replace(/[^0-9]/g, ''))) * 100)}% OFF
                  </Badge>
                </div>

                {/* CTA Button */}
                <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Purchase Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-12 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-100 text-center">
          <p className="text-gray-600">
            All digital products come with <span className="font-bold text-purple-600">lifetime access</span> and regular updates. 
            <span className="block mt-2">Members get exclusive discounts on all products!</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default DigitalProducts;
