import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useLanguage } from '../context/LanguageContext';

const HeroSection = ({ onSearch }) => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      onSearch(searchQuery);
      // Scroll to AI Tools section
      const toolsSection = document.getElementById('ai-tools-section');
      if (toolsSection) {
        toolsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Image Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://customer-assets.emergentagent.com/job_thaiaimarket/artifacts/tozrxjik_particle-explosion-7680x4320-10073.jpg"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-6">
            <Sparkles className="w-4 h-4 text-purple-600 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]" />
            <span className="text-sm font-medium text-gray-700 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">{t('hero.badge')}</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-[0_6px_12px_rgba(0,0,0,0.95)]">
            {t('hero.title')}
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_6px_12px_rgba(0,0,0,0.95)]">
              {t('hero.titleHighlight')}
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl text-white mb-10 max-w-3xl mx-auto drop-shadow-[0_4px_10px_rgba(0,0,0,0.95)]">
            {t('hero.subtitle')}
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder={t('hero.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearch}
                className="pl-12 pr-4 py-6 text-lg rounded-full border-2 border-gray-200 focus:border-purple-400 shadow-lg bg-white"
              />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              onClick={() => {
                const toolsSection = document.getElementById('ai-tools-section');
                if (toolsSection) toolsSection.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {t('hero.explore')}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-6 text-lg rounded-full transition-all shadow-lg"
              onClick={() => {
                const tutorialsSection = document.getElementById('tutorials-section');
                if (tutorialsSection) tutorialsSection.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {t('hero.watch')}
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 pt-8 border-t border-white/30">
            <p className="text-sm text-white mb-4 drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)]">{t('hero.trusted')}</p>
            <div className="flex flex-wrap justify-center items-center gap-8">
              <span className="text-2xl font-bold text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.95)]">FutureSkill</span>
              <span className="text-2xl font-bold text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.95)]">AI Thai Gen</span>
              <span className="text-2xl font-bold text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.95)]">H-AI Academy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
