import React, { useState, useEffect } from 'react';
import { FourFlapEnvelope } from './components/FourFlapEnvelope';
import { AudioPlayer } from './components/AudioPlayer';
import { TopQuoteHero } from './components/TopQuoteHero';
import { CountdownTimer } from './components/CountdownTimer';
import { ScheduleSection } from './components/ScheduleSection';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { QASection } from './components/QASection';
import { FooterSection } from './components/FooterSection';

export const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isHeroTextVisible, setIsHeroTextVisible] = useState(false);

  // Force page to always start at the very top (Hero) on refresh / load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // While envelope is closed, lock scroll at top so background cannot be scrolled or restore position
  useEffect(() => {
    if (!isEnvelopeOpen) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isEnvelopeOpen]);

  const handleOpenEnvelope = () => {
    // Instant snap to top (never smooth scroll from bottom across sections)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setIsEnvelopeOpen(true);

    // Smoothly reveal hero text as envelope completes dissolving
    setTimeout(() => {
      setIsHeroTextVisible(true);
    }, 450);
  };

  return (
    <div className="min-h-screen bg-[#111814] flex justify-center selection:bg-[#385165]/30 selection:text-[#141F18] overflow-x-hidden">
      {/* Mobile Card Frame */}
      <div className="w-full max-w-[440px] min-h-screen bg-[#030D1B] relative shadow-[0_0_60px_rgba(0,0,0,0.6)] border-x border-[#1A2E44]/50 flex flex-col">
        {/* Envelope Opening Splash Screen */}
        <FourFlapEnvelope
          isOpen={isEnvelopeOpen}
          onOpen={handleOpenEnvelope}
        />

        {/* Floating Audio Controller */}
        <AudioPlayer autoPlayTrigger={isEnvelopeOpen} />

        {/* 1. Main Hero Section with Video */}
        <TopQuoteHero isPlaying={isEnvelopeOpen} isVisible={isHeroTextVisible} />

        {/* 2. Live Countdown Timer */}
        <CountdownTimer />

        {/* 3. Schedule of Events */}
        <ScheduleSection />

        {/* 5. Venue Section & Map */}
        <VenueSection />

        {/* 6. Interactive RSVP */}
        <RsvpSection />

        {/* 7. Q&A / Helpful Notes */}
        <QASection />

        {/* 8. Footer */}
        <FooterSection />
      </div>
    </div>
  );
};

export default App;
