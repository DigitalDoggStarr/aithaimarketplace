import React, { useState } from 'react';
import { Search, Menu, X, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-400 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">AI</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              {t('nav.aitools')}
            </Link>
            <Link to="/tutorials" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              {t('nav.tutorials')}
            </Link>
            <Link to="/resources" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              {t('nav.resources')}
            </Link>
            <Link to="/digital-marketing" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              {t('nav.makemoney')}
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher - Now functional */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="space-x-1"
              onClick={toggleLanguage}
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'EN 🇺🇸' : 'TH 🇹🇭'}</span>
            </Button>
            
            <Link to="/login">
              <Button variant="outline" size="sm">
                {t('nav.login')}
              </Button>
            </Link>
            
            <Link to="/signup">
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-lg">
                {t('nav.joinfree')}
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
              {t('nav.aitools')}
            </Link>
            <Link to="/tutorials" className="block text-gray-700 hover:text-purple-600 py-2">
              {t('nav.tutorials')}
            </Link>
            <Link to="/resources" className="block text-gray-700 hover:text-purple-600 py-2">
              {t('nav.resources')}
            </Link>
            <Link to="/digital-marketing" className="block text-gray-700 hover:text-purple-600 py-2">
              {t('nav.makemoney')}
            </Link>
            <div className="pt-3 border-t border-gray-200 space-y-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full justify-start space-x-2"
                onClick={toggleLanguage}
              >
                <Globe className="w-4 h-4" />
                <span>{language === 'en' ? 'EN 🇺🇸 / TH 🇹🇭' : 'TH 🇹🇭 / EN 🇺🇸'}</span>
              </Button>
              <Link to="/login" className="block">
                <Button variant="outline" size="sm" className="w-full">
                  {t('nav.login')}
                </Button>
              </Link>
              <Link to="/signup" className="block">
                <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-lg">
                  {t('nav.joinfree')}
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
