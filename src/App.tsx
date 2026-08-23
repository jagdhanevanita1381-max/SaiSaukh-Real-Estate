import React from 'react';
import { DataProvider } from './context/DataContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { AvailablePlotsSection } from './components/AvailablePlotsSection';
import { PriceBanner } from './components/PriceBanner';
import { CombinedFeaturesSection } from './components/CombinedFeaturesSection';
import { CombinedGalleryTestimonialsSection } from './components/CombinedGalleryTestimonialsSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { Footer } from './components/Footer';
import { SiteVisitModal } from './components/SiteVisitModal';
import { PlotDetailModal } from './components/PlotDetailModal';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLoginModal } from './components/AdminLoginModal';
import { FloatingActions } from './components/FloatingActions';

export function App() {
  return (
    <DataProvider>
      <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans antialiased selection:bg-[#F59E0B] selection:text-black pb-16 sm:pb-0">
        
        {/* Navigation Bar */}
        <Navbar />

        {/* Hero Section (Dark Midnight with Gold Headlines) */}
        <Hero />

        {/* About Section (Clean Light/White Background) */}
        <AboutSection />

        {/* Available Plots Section (Clean Light/Slate Background) */}
        <AvailablePlotsSection />

        {/* Key Price Banner (Deep Indigo/Navy Gradient) */}
        <PriceBanner />

        {/* Combined Features & Why Choose Us Section (Pure White Background) */}
        <CombinedFeaturesSection />

        {/* Combined Gallery & Testimonials Section (Pure White Background) */}
        <CombinedGalleryTestimonialsSection />

        {/* Site Visit Invitation CTA Banner (Royal Navy/Indigo Banner) */}
        <CtaBannerSection />

        {/* Footer (Dark Pitch Black) */}
        <Footer />

        {/* Floating Actions & Mobile Bar */}
        <FloatingActions />

        {/* Modals */}
        <SiteVisitModal />
        <PlotDetailModal />
        <AdminLoginModal />
        <AdminDashboard />

      </div>
    </DataProvider>
  );
}

export default App;
