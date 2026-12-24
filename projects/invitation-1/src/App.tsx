import React, { useState } from 'react';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { BackgroundMusic } from './components/BackgroundMusic';
import { TopQuoteHero } from './components/TopQuoteHero';
import { CountdownTimer } from './components/CountdownTimer';
import { EventTimeline } from './components/EventTimeline';
import { VenueSection } from './components/VenueSection';
import { QASection } from './components/QASection';
import { RsvpSection } from './components/RsvpSection';
import { FooterSection } from './components/FooterSection';
import { DesktopView } from './components/DesktopView';

export const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(() => {
    return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('open');
  });

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    // Smooth scroll to top when opened
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#1F1714] selection:bg-[#D4AF37]/30 selection:text-[#231A14]">
      {/* Envelope Opening Splash Screen (Full Screen Modal) */}
      <OpeningEnvelope
        isOpen={isEnvelopeOpen}
        onOpen={handleOpenEnvelope}
      />

      {/* Floating Background Music Controller (Shared single audio instance) */}
      <BackgroundMusic autoPlayTrigger={isEnvelopeOpen} showControl={isEnvelopeOpen} />

      {/* =========================================================================
          1. MOBILE VIEW (Strictly untouched, strictly < lg, 100% unchanged)
      ========================================================================= */}
      <div className="lg:hidden w-full flex justify-center bg-[#1F1714]">
        <div className="w-full max-w-[440px] min-h-screen bg-[#FAF7F2] relative shadow-[0_0_60px_rgba(0,0,0,0.6)] border-x border-[#EADCC8]/80 flex flex-col">
          {/* 1. Upper Top Quotes & Main Hero Section - video starts playing when envelope is opened */}
          <TopQuoteHero isPlaying={isEnvelopeOpen} />

          {/* 2. Live Countdown Timer */}
          <CountdownTimer />

          {/* 4. Event Timeline */}
          <EventTimeline />

          {/* 5. The Venue & Directions */}
          <VenueSection />

          {/* 6. Interactive RSVP Section */}
          <RsvpSection />

          {/* 7. Helpful Q&A Section & 8. Footer on a continuous seamless stationery card */}
          <div
            className="relative w-full bg-cover bg-center bg-no-repeat overflow-hidden border-t border-[#E8DFC9]/70 select-none"
            style={{
              backgroundImage: `url('/invitation-1/assets/cream_watercolor_stationery.png')`,
            }}
          >
            <QASection />
            <FooterSection />
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. DESKTOP FULL-WIDTH VIEW (Strictly hidden on mobile, active on lg+)
      ========================================================================= */}
      <div className="hidden lg:block w-full">
        <DesktopView isEnvelopeOpen={isEnvelopeOpen} />
      </div>
    </div>
  );
};

export default App;
