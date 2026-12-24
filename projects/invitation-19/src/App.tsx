import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollTrigger } from './gsap';
import { OpeningPage } from './components/OpeningPage';
import { Hero } from './components/Hero';
import { WeddingMessageSection } from './components/scroll/WeddingMessageSection';
import { FamiliesSection } from './components/FamiliesSection';
import { WeddingDetails } from './components/WeddingDetails';
import { PreWeddingSection } from './components/PreWeddingSection';
import { RsvpSection } from './components/RsvpSection';
import { ClosingSection } from './components/ClosingSection';
import { AudioPlayer } from './components/AudioPlayer';

export const App: React.FC = () => {
  const skipOpening =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('open');

  const [isOpen, setIsOpen] = useState(skipOpening);
  const [heroRevealed, setHeroRevealed] = useState(skipOpening);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  // Force top scroll on fresh load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Lock background scrolling while Opening door is closed, then refresh GSAP ScrollTrigger on open
  useEffect(() => {
    if (!isOpen) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      return () => window.clearTimeout(id);
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  // Refresh ScrollTrigger when lazy images finish loading
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const handleOpen = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setAudioUnlocked(true);
    setHeroRevealed(true);
    setIsOpen(true);
  };

  return (
    <div className="relative min-h-screen w-full bg-teak-deep">
      {/* Desktop ambient blurred backdrop behind the centered 9:16 mobile column */}
      <div aria-hidden="true" className="fixed inset-0 -z-10">
        <img
          src="/invitation-19/assets/hk/hero-mandapam.webp"
          alt=""
          className="h-full w-full scale-110 object-cover opacity-55 blur-2xl brightness-[0.42]"
        />
      </div>

      {/* 1. Opening Splash */}
      <OpeningPage
        isOpen={isOpen}
        onStartReveal={() => setHeroRevealed(true)}
        onOpen={handleOpen}
        onStartAudio={() => setAudioUnlocked(true)}
      />

      {/* Floating Audio Controller */}
      <AudioPlayer isOpen={audioUnlocked || isOpen} />

      {/* Centered Mobile-Focused Invitation Column (max-w-[30rem]) */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        className="relative mx-auto w-full max-w-[30rem] overflow-x-clip shadow-[0_0_90px_rgba(0,0,0,0.65)]"
      >
        {/* 2. Hero with Couple Names (Tamil + English) & Live Countdown */}
        <Hero isRevealed={heroRevealed} />

        {/* 3. Interactive Royal Wedding Scroll Message */}
        <WeddingMessageSection />

        {/* 4. Families — Groom & Bride Lineages in Tamil & English */}
        <FamiliesSection />

        {/* 5. Wedding Details — Muhurtham, Tamil Panchangam, Venue Map & Pre-Wedding */}
        <WeddingDetails />

        {/* 6. Pre-Wedding Ceremonies — Muhurthakaal & Nallungu Cards */}
        <PreWeddingSection />

        {/* 8. RSVP & Family Contacts */}
        <RsvpSection />

        {/* 9. Thank You — Photo-Oriented Closing */}
        <ClosingSection />
      </motion.main>
    </div>
  );
};

export default App;
