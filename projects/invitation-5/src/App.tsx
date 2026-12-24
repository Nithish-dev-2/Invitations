import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Opening } from './components/Opening';
import { Hero } from './components/Hero';
import { SacredBeginning } from './components/SacredBeginning';
import { InvitationMessage } from './components/InvitationMessage';
import { CountdownSection } from './components/CountdownSection';
import { PhotoGallery } from './components/PhotoGallery';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { Finale } from './components/Finale';
import { AudioPlayer } from './components/AudioPlayer';
import { audioManager } from './utils/audioManager';

export const App: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  const handleOpeningStart = () => {
    setIsOpening(true);
  };

  const handleEnter = () => {
    setIsOpening(true);
    setEntered(true);
    audioManager.play();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen bg-[#050D18] text-[#FFFDF9] font-manrope selection:bg-[#C5A059]/30 selection:text-[#FFFDF9] overflow-x-hidden">
      {/* 1. Opening Curtain & Entrance Gate */}
      <AnimatePresence>
        {!entered && (
          <Opening
            onEnter={handleEnter}
            onOpeningStart={handleOpeningStart}
          />
        )}
      </AnimatePresence>

      {/* 2. Main Content Sections */}
      <main className="w-full flex flex-col items-center">
        {/* Hero Section with Royal Staggered Reveal Animation */}
        <Hero isRevealed={isOpening || entered} />

        {/* Sacred Beginning & November 2026 Calendar (Matches Screenshot 2) */}
        <SacredBeginning />

        {/* The Couple's Love Message */}
        <InvitationMessage />

        {/* Live Engagement Countdown (Matches Screenshot 3) */}
        <CountdownSection />

        {/* Journey & Photo Gallery */}
        <PhotoGallery />

        {/* Venue, Waze & Navigation (Matches Screenshot 1) */}
        <VenueSection />

        {/* Interactive RSVP Form */}
        <RsvpSection />

        {/* Finale & Blessings */}
        <Finale />
      </main>

      {/* Ultra-Minimal Floating Audio Player */}
      <AudioPlayer />
    </div>
  );
};

export default App;
