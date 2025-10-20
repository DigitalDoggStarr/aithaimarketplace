import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AIToolsDirectory from '../components/AIToolsDirectory';
import TutorialsSection from '../components/TutorialsSection';
import EducationalCenters from '../components/EducationalCenters';
import DigitalMarketing from '../components/DigitalMarketing';
import DigitalProducts from '../components/DigitalProducts';
import CommunitySection from '../components/CommunitySection';
import Footer from '../components/Footer';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <HeroSection onSearch={handleSearch} />
      <AIToolsDirectory searchQuery={searchQuery} />
      <TutorialsSection />
      <EducationalCenters />
      <DigitalMarketing />
      <DigitalProducts />
      <CommunitySection />
      <Footer />
    </div>
  );
};

export default Home;
