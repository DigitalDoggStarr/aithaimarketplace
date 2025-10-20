import React, { useState } from 'react';
import { Search, Menu, X, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">AI</span>
            </div>
            <span className="text-xl font-bold text-gray-900">AiThaiMarketPlace</span>
            <span className="text-sm text-gray-500">.xyz</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              AI Tools
            </Link>
            <Link to="/tutorials" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              Tutorials
            </Link>
            <Link to="/resources" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              Resources
            </Link>
            <Link to="/digital-marketing" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              Make Money
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher - Non-functional placeholder */}
            <Button variant="ghost" size="sm" className="space-x-1">
              <Globe className="w-4 h-4" />
              <span>EN</span>
              <span className="text-xs">🇺🇸</span>
            </Button>
            
            <Link to="/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
            
            <Link to="/signup">
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white">
                Join Free
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-3">
            <Link to="/" className="block text-gray-700 hover:text-purple-600 py-2">
              AI Tools
            </Link>
            <Link to="/tutorials" className="block text-gray-700 hover:text-purple-600 py-2">
              Tutorials
            </Link>
            <Link to="/resources" className="block text-gray-700 hover:text-purple-600 py-2">
              Resources
            </Link>
            <Link to="/digital-marketing" className="block text-gray-700 hover:text-purple-600 py-2">
              Make Money
            </Link>
            <div className="pt-3 border-t border-gray-200 space-y-2">
              <Button variant="ghost" size="sm" className="w-full justify-start space-x-2">
                <Globe className="w-4 h-4" />
                <span>EN 🇺🇸 / TH 🇹🇭</span>
              </Button>
              <Link to="/login" className="block">
                <Button variant="outline" size="sm" className="w-full">
                  Login
                </Button>
              </Link>
              <Link to="/signup" className="block">
                <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white">
                  Join Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
