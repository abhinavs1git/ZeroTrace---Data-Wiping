import { useState } from 'react';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Simulator from './components/Simulator';
import TechnologySection from './components/TechnologySection';
import ImpactSection from './components/ImpactSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <Hero />
      <ProblemSection />
      <Simulator />
      <TechnologySection />
      <ImpactSection />
      <CTASection />
      <Footer />
    </div>
  );
}
