import React, { useState, useEffect } from 'react';
import { ZivaRibbonSplash } from './components/ZivaRibbonSplash';
import { ZivaBoutiqueHero } from './components/ZivaBoutiqueHero';
import { SaveTheDateSection } from './sections/SaveTheDateSection';
import { GrandUnveilingSection } from './sections/GrandUnveilingSection';
import { ChiefGuestSection } from './sections/ChiefGuestSection';
import { WelcomeSection } from './sections/WelcomeSection';
import { RsvpSection } from './sections/RsvpSection';
import { MusicPlayer } from './components/MusicPlayer';
import { EVENT_DATA } from './data/invitationData';

export const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(() => {
    return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('open');
  });
  const [isHeroRevealed, setIsHeroRevealed] = useState(() => {
    return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('open');
  });

  const handleOpenEnvelope = () => {
    setIsHeroRevealed(true);
    setIsEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpeningStart = () => {
    setIsHeroRevealed(true);
  };

  // Lock body scroll while opening modal is visible
  useEffect(() => {
    if (!isEnvelopeOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isEnvelopeOpen]);

  return (
    <div className="min-h-screen bg-[#070D0A] flex justify-center text-[#1D2B22] selection:bg-[#D4AF37]/30 selection:text-[#FAF6EF] overflow-x-hidden">
      {/* 0. Premium Store-Opening Invitation Splash Screen */}
      <ZivaRibbonSplash
        isOpen={isEnvelopeOpen}
        onOpen={handleOpenEnvelope}
        onOpeningStart={handleOpeningStart}
      />

      {/* Floating Music Player */}
      <MusicPlayer autoPlayTrigger={isEnvelopeOpen} />

      {/* Main Single-Column Luxury Portrait Invitation Canvas */}
      <main className="w-full max-w-[480px] sm:max-w-[500px] min-h-screen bg-[#FDF3E4] shadow-[0_0_80px_rgba(0,0,0,0.9)] border-x border-[#D4AF37]/25 relative flex flex-col">
        {/* 1. Palm-lined Boutique Hero with GSAP Animated Satin Cloth & Live Countdown */}
        <ZivaBoutiqueHero
          isRevealed={isHeroRevealed}
          targetDate={EVENT_DATA.eventDateISO}
          onCtaClick={() => {
            const saveDateElement = document.getElementById('save-the-date');
            if (saveDateElement) {
              saveDateElement.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
            }
          }}
        />

        {/* 2. Save The Date & Venue Section with Animated Calendar, Bow and Bespoke Map */}
        <SaveTheDateSection />

        {/* 3. A Grand Unveiling with Scissors & Fabric Cutting Sequence */}
        <GrandUnveilingSection />

        {/* 4. Our Chief Guest: Arjun Mehra */}
        <ChiefGuestSection />

        {/* 5. RSVP: dummy confirmation form (local only — nothing is sent anywhere) */}
        <RsvpSection />

        {/* 6. Official Cordial Invitation Announcement Card: All Are Welcome (Closing Finale) */}
        <WelcomeSection />
      </main>
    </div>
  );
};

export default App;
