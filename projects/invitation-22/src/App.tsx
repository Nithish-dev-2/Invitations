import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Music2, Pause, Play } from 'lucide-react';
import ShorelineOpening from './shoreline/ShorelineOpening';
import MountainMistHero from './hero/MountainMistHero';
import settledArt from './hero/assets/settled-art.webp';
import mistHeroVideo from './hero/assets/mist-hero-clean.mp4';
import sunlitCourtyardArt from './assets/sunlit-temple-courtyard.webp';
import { WelcomeSection } from './components/WelcomeSection';
import { ShoreInvitationSection } from './components/ShoreInvitationSection';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { WeddingTimeline } from './wedding-timeline/WeddingTimeline';
import sunlitBeigeBg from './wedding-timeline/assets/sunlit-beige.webp';
import { ShoreFooter } from './components/ShoreFooter';

/**
 * Invitation 22 — Arjun & Meera
 * 1. Opening Screen: <ShorelineOpening onOpen={openInvitation} />
 * 2. Hero Section: <MountainMistHero isActive={isHeroReady} /> (9:16 video + GSAP synced typography)
 * 3. Subsequent Invitation Details, Ceremonies, RSVP & Footer
 */
export const App: React.FC = () => {
  const skipOpening =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).has('open') ||
      new URLSearchParams(window.location.search).has('hero'));

  const [isOpened, setIsOpened] = useState(skipOpening);
  const [isHeroReady, setIsHeroReady] = useState(skipOpening);
  const [showOpenFlash, setShowOpenFlash] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const reduced = useReducedMotion();

  const startWeddingMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;

    void audio.play().catch(() => setIsMusicPlaying(false));
  }, []);

  const toggleWeddingMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play().catch(() => setIsMusicPlaying(false));
    } else {
      audio.pause();
    }
  }, []);

  useEffect(() => {
    if (isOpened) startWeddingMusic();
  }, [isOpened, startWeddingMusic]);

  // Lock page scrolling only while the shoreline opening cover is closed
  useEffect(() => {
    if (!isOpened) {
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
  }, [isOpened]);

  const openInvitation = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setIsOpened(true);
    if (reduced) {
      setIsHeroReady(true);
    } else {
      setShowOpenFlash(true);
      window.setTimeout(() => setIsHeroReady(true), 120);
      window.setTimeout(() => setShowOpenFlash(false), 900);
    }
  };

  return (
    <div
      className={`relative min-h-[100svh] w-full isolate transition-colors duration-700 ${
        isOpened ? 'bg-[#ede6df]' : 'bg-[#e7d8c5]'
      }`}
    >
      {/* Ambient architectural wash flanking the 9:16 portrait column on wider viewports */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <img
          src={isOpened ? settledArt : sunlitCourtyardArt}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-30 blur-lg transition-opacity duration-500"
        />
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            isOpened ? 'bg-[#ede6df]/68' : 'bg-[#eadbc9]/52'
          }`}
        />
      </div>

      {/* Warm Sunlit Flash on Open */}
      {showOpenFlash && !reduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.85, times: [0, 0.18, 1], ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-50 bg-[#fffef9]"
        />
      )}

      {/* Opening Screen fades cleanly beneath the flash; pre-buffer hero video in background */}
      <audio
        ref={audioRef}
        src="/invitation-22/assets/music/ennavale-violin-cover.mp3"
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onEnded={() => setIsMusicPlaying(false)}
      />

      {!isOpened && (
        <video
          src={mistHeroVideo}
          preload="auto"
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none fixed h-0 w-0 opacity-0"
        />
      )}
      <AnimatePresence onExitComplete={() => setIsHeroReady(true)}>
        {!isOpened && (
          <motion.div
            key="shoreline-opening"
            initial={false}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.55, ease: 'easeOut' }}
            className="fixed inset-0 z-40 overflow-hidden bg-transparent"
          >
            <ShorelineOpening onOpen={openInvitation} onUnlockAudio={startWeddingMusic} />
          </motion.div>
        )}
      </AnimatePresence>

      {isOpened && (
        <motion.button
          type="button"
          data-audio-toggle
          onClick={toggleWeddingMusic}
          aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
          aria-pressed={isMusicPlaying}
          title={isMusicPlaying ? 'Pause music' : 'Play music'}
          whileTap={{ scale: 0.92 }}
          className="fixed top-3.5 z-[30] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d3a359]/80 bg-[#5c162b]/90 text-[#fcf5ee] shadow-[0_5px_16px_rgba(92,22,43,0.28),inset_0_0_0_2px_rgba(255,250,245,0.1)] backdrop-blur-md transition-colors hover:bg-[#4b1123] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d3a359] sm:h-11 sm:w-11"
          style={{
            right: 'max(0.75rem, calc(50vw - min(50vw, 28.125dvh) + 0.75rem))',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-full border border-[#d3a359]/55"
          />
          <Music2 className="h-[18px] w-[18px] stroke-[#fcf5ee] stroke-[1.9]" />
          <span
            aria-hidden="true"
            className="absolute right-[3px] bottom-[3px] flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#d3a359] bg-[#f5e3cf] text-[#5c162b] shadow-sm"
          >
            {isMusicPlaying ? (
              <Pause className="h-[8px] w-[8px] fill-current stroke-current stroke-[2]" />
            ) : (
              <Play className="ml-px h-[8px] w-[8px] fill-current stroke-current stroke-[2]" />
            )}
          </span>
        </motion.button>
      )}

      {/* Main Wedding Invitation (immediately scrollable once opened) */}
      {isOpened && (
        <motion.main
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0.01 : 0.5, ease: 'easeOut' }}
        >
          {/* Section 1: Mountain-Mist 9:16 Portrait Hero */}
          <MountainMistHero isActive={isHeroReady} />

          {/* Subsequent Invitation Sections aligned to the same 9:16 portrait column */}
          <div className="shore-invitation-column relative z-10 mx-auto overflow-x-clip shadow-[24px_0_54px_-18px_rgba(41,32,54,0.12),-24px_0_54px_-18px_rgba(41,32,54,0.12)]">
            <WelcomeSection />
            <ShoreInvitationSection />
            <div className="relative">
              <SaveTheDateSection />
              <div className="pointer-events-none absolute bottom-0 left-[-2.5%] z-40 w-[105%] translate-y-[42%]">
                <img
                  src="/invitation-22/assets/save-the-date/maroon-silk-swag-with-gold-filigree.webp"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="block h-auto w-full translate-y-1 opacity-80 select-none"
                  style={{
                    maskImage: 'linear-gradient(90deg, #000 0%, #000 38%, transparent 43%)',
                    WebkitMaskImage: 'linear-gradient(90deg, #000 0%, #000 38%, transparent 43%)',
                  }}
                />
                <img
                  src="/invitation-22/assets/save-the-date/maroon-silk-swag-with-gold-filigree.webp"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-contain opacity-80 select-none"
                  style={{
                    maskImage: 'linear-gradient(90deg, transparent 0%, transparent 38%, #000 43%)',
                    WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, transparent 38%, #000 43%)',
                  }}
                />
              </div>
            </div>
            <WeddingTimeline backgroundUrl={sunlitBeigeBg} />
            <ShoreFooter />
          </div>
        </motion.main>
      )}
    </div>
  );
};

export default App;
