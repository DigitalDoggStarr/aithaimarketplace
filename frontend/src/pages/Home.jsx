import React, { useState } from 'react';
import { Search, Star, BookmarkPlus, Flame, MessageSquare, Mail, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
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
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <HeroSection />
      <AIToolsDirectory />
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
