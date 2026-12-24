import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Opening } from './components/Opening';
import { Hero } from './components/Hero';
import { InvitationMessage } from './components/InvitationMessage';
import { FamilySection } from './components/FamilySection';
import { SacredBeginning } from './components/SacredBeginning';
import { Celebrations } from './components/Celebrations';
import { CountdownSection } from './components/CountdownSection';
import { VenueSection } from './components/VenueSection';
import { Finale } from './components/Finale';
import { audioManager } from './utils/audioManager';

export const App: React.FC = () => {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  const handleEnter = () => {
    setEntered(true);
    audioManager.play();
    // Smooth scroll to top when entered
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#FAF6EF] text-[#0C1B2E] font-manrope selection:bg-[#C5A059]/30 selection:text-[#0C1B2E] overflow-x-hidden">
      {/* 1. Opening Silk Curtain & Wax Seal Gate */}
      <AnimatePresence>
        {!entered && <Opening onEnter={handleEnter} />}
      </AnimatePresence>

      {/* 2. Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. The Invitation Message */}
        <InvitationMessage />

        {/* 3. Two Families Section */}
        <FamilySection />

        {/* Sacred Beginning & Love Card */}
        <SacredBeginning />

        {/* Celebrations & Timeline */}
        <Celebrations />

        {/* Countdown to Oct 25, 2026 */}
        <CountdownSection />

        {/* Venue, Map, and Video Tour */}
        <VenueSection />

        {/* Finale & Footer */}
        <Finale />
      </main>
    </div>
  );
};

export default App;
