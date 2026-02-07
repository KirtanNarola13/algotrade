
import React, { useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import HowItWorks from './components/HowItWorks.tsx';
import Features from './components/Features.tsx';
import Testimonials from './components/Testimonials.tsx';
import CTASection from './components/CTASection.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  useEffect(() => {
    // Basic smooth scroll reveal observer can be added here if needed
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Testimonials />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="p-8 border border-white/5 rounded-2xl bg-white/[0.02] text-center">
            <p className="text-gray-500 text-sm max-w-3xl mx-auto leading-relaxed">
              <span className="font-semibold block mb-2 text-gray-400 uppercase tracking-widest text-[10px]">Disclaimer</span>
              Trading in financial markets involves risk. Algorithmic trading systems are subject to market volatility. 
              Past performance does not guarantee future results. This service is for educational and informational 
              purposes only. Never trade with money you cannot afford to lose.
            </p>
          </div>
        </div>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
