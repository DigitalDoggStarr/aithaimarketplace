import React, { useState } from 'react';
import { Mail, MessageCircle, Youtube, Facebook, Instagram, Twitter, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';

const CommunitySection = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Mock subscription
    alert('Thank you for subscribing! (Mock data)');
    setEmail('');
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Join Our Thriving AI Community</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with thousands of AI enthusiasts, get exclusive updates, and be part of Thailand's fastest-growing AI community
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Newsletter Subscription */}
          <Card className="border-2 border-purple-200 hover:border-purple-300 transition-all">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Email Newsletter</h3>
                  <p className="text-sm text-gray-500">Weekly AI insights & updates</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Get the latest AI tools, tutorials, and news delivered directly to your inbox every week.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                />
                <Button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Skool Community */}
          <Card className="border-2 border-blue-200 hover:border-blue-300 transition-all">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Skool Community</h3>
                  <p className="text-sm text-gray-500">Exclusive member discussions</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Join our private Skool community for in-depth discussions, networking, and exclusive content.
              </p>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white">
                Join on Skool
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Social Media Links */}
        <div className="bg-white rounded-2xl p-8 border-2 border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Follow Us on Social Media</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {/* YouTube */}
            <a 
              href="https://youtube.com/@AIThaiCoFounder" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-xl hover:bg-red-50 transition-all group border-2 border-gray-100 hover:border-red-200"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Youtube className="w-8 h-8 text-red-600" />
              </div>
              <span className="font-medium text-gray-700 group-hover:text-red-600 transition-colors">YouTube</span>
            </a>

            {/* Facebook */}
            <a 
              href="https://facebook.com/AIThaiMarketPlace" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-xl hover:bg-blue-50 transition-all group border-2 border-gray-100 hover:border-blue-200"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Facebook className="w-8 h-8 text-blue-600" />
              </div>
              <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Facebook</span>
            </a>

            {/* Instagram */}
            <a 
              href="https://instagram.com/AIThaiMarketPlace" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-xl hover:bg-pink-50 transition-all group border-2 border-gray-100 hover:border-pink-200"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Instagram className="w-8 h-8 text-pink-600" />
              </div>
              <span className="font-medium text-gray-700 group-hover:text-pink-600 transition-colors">Instagram</span>
            </a>

            {/* Twitter/X */}
            <a 
              href="https://twitter.com/AIThaiMarket" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-xl hover:bg-gray-100 transition-all group border-2 border-gray-100 hover:border-gray-300"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Twitter className="w-8 h-8 text-gray-700" />
              </div>
              <span className="font-medium text-gray-700 transition-colors">X (Twitter)</span>
            </a>

            {/* Discord */}
            <a 
              href="https://discord.gg/aithaimarket" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-xl hover:bg-indigo-50 transition-all group border-2 border-gray-100 hover:border-indigo-200"
            >
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-8 h-8 text-indigo-600" />
              </div>
              <span className="font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">Discord</span>
            </a>
          </div>
        </div>

        {/* Consultancy Services CTA - Subtle */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-2">Looking for professional AI integration services for your business?</p>
          <Button variant="link" className="text-orange-600 hover:text-orange-700">
            Explore Our AI Consultancy Services →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
