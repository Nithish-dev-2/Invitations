import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { OpeningPage } from './components/OpeningPage';
import { Hero } from './components/Hero';
import { Welcome } from './components/Welcome';
import { Invitation } from './components/Invitation';
import { SaveTheDate } from './components/SaveTheDate';
import { Story } from './components/Story';
import { Families } from './components/Families';
import { Itinerary } from './components/Itinerary';
import { Venues } from './components/Venues';
import { Gallery } from './components/Gallery';
import { Rsvp } from './components/Rsvp';
import { Faq } from './components/Faq';
import { Registry } from './components/Registry';
import { Guestbook } from './components/Guestbook';
import { Closing } from './components/Closing';
import { AudioPlayer } from './components/AudioPlayer';
import { BACKGROUNDS } from './weddingDetails';
import { useAutoScroll } from './useAutoScroll';

export const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(() => {
    return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('open');
  });
  const [isAudioTriggered, setIsAudioTriggered] = useState(false);

  // Force page to always start at the very top (Hero) on refresh / load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // While envelope/opening page is active, lock scroll at top so background cannot be scrolled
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

  // Glides through the pages on its own once the invitation is opened
  useAutoScroll(isEnvelopeOpen);

  const handleStartAudio = () => {
    setIsAudioTriggered(true);
  };

  const handleOpenEnvelope = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setIsAudioTriggered(true);
    setIsEnvelopeOpen(true);
  };

  return (
    <div className="relative min-h-screen w-full">
      {/* Wide screens: the basilica, softly blurred, behind the invitation column */}
      <div aria-hidden="true" className="fixed inset-0 -z-10">
        <img src={BACKGROUNDS.basilicaNight} alt="" className="h-full w-full scale-110 object-cover blur-2xl brightness-[.45]" />
      </div>

      {/* Opening Page Splash Screen with Video (like invitation 2) */}
      <OpeningPage
        isOpen={isEnvelopeOpen}
        onOpen={handleOpenEnvelope}
        onStartAudio={handleStartAudio}
      />

      {/* Floating Audio Controller */}
      <AudioPlayer isOpen={isAudioTriggered || isEnvelopeOpen} />

      <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative mx-auto w-full max-w-[30rem] overflow-x-clip shadow-[0_0_90px_rgba(0,0,0,0.6)]"
        >
          <Hero isRevealed={isEnvelopeOpen} />
          <Welcome />
          <Invitation />
          <SaveTheDate />
          <Story />
          <Families />
          <Itinerary />
          <Venues />
          <Gallery />
          <Rsvp />
          <Faq />
          <Registry />
          <Guestbook />
          <Closing />
        </motion.main>
    </div>
  );
};

export default App;
