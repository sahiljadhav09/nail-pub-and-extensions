import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PromoBanner from './components/PromoBanner';
import StudioVideoSection from './components/StudioVideoSection';
import StudioStorySection from './components/StudioStorySection';
import ShopSection from './components/ShopSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PromoBanner />
        <StudioVideoSection />
        <StudioStorySection />
        <ShopSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
