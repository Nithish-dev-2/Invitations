import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Music2, Pause, Play } from 'lucide-react';
import romanticBoatImg from './assets/romantic-wedding-boat-at-sunset.png';
import { OpeningBoatHero } from './hero/OpeningBoatHero';
import { HeroSection } from './hero/HeroSection';
import { LanternRevealSection } from './components/LanternRevealSection';
import { SaveTheDate } from './components/SaveTheDate';
import { OurStoriesSection } from './components/our-stories/OurStoriesSection';
import { WeddingTimelineSection } from './components/wedding-timeline/WeddingTimelineSection';
import { ThankYouSection } from './components/thank-you/ThankYouSection';

/**
 * Invitation 23 — Adam & Eve (Hero -> Families -> Save the Date -> Our Stories -> Wedding Timeline -> Thank You)
 * 1. Opening Screen (<OpeningBoatHero />): Living watercolor wedding boat at sunset with pull-to-open rope
 * 2. Dusk Blush Dissolve: Soft warm sunset handover into the main invitation terrace
 * 3. Hero Section (<HeroSection />): Fixed hand-painted wedding illustration with coastal wind petals & live crimson typography
 * 4. Scroll Journey: Families & Save the Date, Our Stories collage, Wedding Timeline & Thank You banner
 */
export const App: React.FC = () => {
  const skipOpening =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).has('open') ||
      new URLSearchParams(window.location.search).has('hero'));

  const [isOpened, setIsOpened] = useState(skipOpening);
  const [isHeroReady, setIsHeroReady] = useState(skipOpening);
  const [showPortalFlash, setShowPortalFlash] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const heroReadyTimerRef = useRef<number | null>(null);
  const portalFlashTimerRef = useRef<number | null>(null);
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

  // Keep page scroll locked cleanly while the pull-to-open cover is closed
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

  useEffect(() => {
    return () => {
      if (heroReadyTimerRef.current !== null) window.clearTimeout(heroReadyTimerRef.current);
      if (portalFlashTimerRef.current !== null) window.clearTimeout(portalFlashTimerRef.current);
    };
  }, []);

  const handleOpenInvitation = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    if (heroReadyTimerRef.current !== null) window.clearTimeout(heroReadyTimerRef.current);
    if (portalFlashTimerRef.current !== null) window.clearTimeout(portalFlashTimerRef.current);
    setIsOpened(true);

    if (reduced) {
      setIsHeroReady(true);
      return;
    }

    // Slow sunset veil handover into the Hero terrace reveal
    setShowPortalFlash(true);
    heroReadyTimerRef.current = window.setTimeout(() => {
      setIsHeroReady(true);
    }, 1050);
    portalFlashTimerRef.current = window.setTimeout(() => {
      setShowPortalFlash(false);
    }, 2250);
  };

  return (
    <div
      className={`relative min-h-[100svh] w-full isolate transition-colors duration-700 ${
        isOpened ? 'bg-[#efe3dc]' : 'bg-[#f4d8df]'
      }`}
    >
      {/* Ambient Dusk Wash flanking the 9:16 column on wide displays */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <img
          src={isOpened ? '/invitation-23/assets/hero/bougainvillea-wedding-by-the-sunset-lake.png' : romanticBoatImg}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-40 blur-2xl"
        />
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            isOpened ? 'bg-[#f6ebe5]/64' : 'bg-[#f8dce2]/54'
          }`}
        />
      </div>

      <audio
        ref={audioRef}
        src="/invitation-23/assets/music/extraordinary-moment.mp3"
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onEnded={() => setIsMusicPlaying(false)}
      />

      {/* Stage 1: Pull-to-Open Living Painting Opening Screen */}
      <AnimatePresence onExitComplete={() => setIsHeroReady(true)}>
        {!isOpened && (
          <motion.div
            key="opening"
            initial={false}
            exit={
              reduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 1.075,
                    y: -14,
                    filter: 'blur(6px) brightness(1.06)',
                  }
            }
            transition={{ duration: reduced ? 0.01 : 2.05, ease: [0.35, 0.05, 0.25, 1] }}
            style={{ transformOrigin: '62% 52%' }}
            className="fixed inset-0 z-40 overflow-hidden will-change-[transform,opacity,filter]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <img
                src={romanticBoatImg}
                alt=""
                className="h-full w-full scale-110 object-cover opacity-45 blur-2xl"
              />
              <div className="absolute inset-0 bg-[#f6d6de]/52" />
            </div>
            <OpeningBoatHero
              isOpened={isOpened}
              onInvitationOpen={handleOpenInvitation}
              onUnlockAudio={startWeddingMusic}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft Sunset Horizon Blush Veil sweeping slowly during section handover */}
      <AnimatePresence>
        {showPortalFlash && !reduced && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 0.56, 0], scale: [0.9, 1.15, 1.38] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
            className="pointer-events-none fixed inset-0 z-50"
            style={{
              background:
                'radial-gradient(circle at 77% 52%, rgba(255, 244, 218, 0.88) 0%, rgba(255, 212, 224, 0.46) 44%, rgba(255, 212, 224, 0) 78%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating Rose-Crimson & Lantern-Gold Audio Medallion (matching invitation 22 structure in invitation 23 palette) */}
      {isOpened && (
        <motion.button
          type="button"
          data-audio-toggle
          onClick={toggleWeddingMusic}
          aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
          aria-pressed={isMusicPlaying}
          title={isMusicPlaying ? 'Pause music' : 'Play music'}
          whileTap={{ scale: 0.92 }}
          className="fixed top-3.5 z-[45] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e8c170]/85 bg-gradient-to-b from-[#9b103b]/92 via-[#851635]/94 to-[#6a0f2b]/94 text-[#fff8f4] shadow-[0_6px_18px_rgba(133,28,50,0.28),inset_0_1px_0_rgba(255,244,230,0.24)] backdrop-blur-md transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c170] sm:h-11 sm:w-11"
          style={{
            right: 'max(0.75rem, calc(50vw - min(50vw, 28.125dvh) + 0.75rem))',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-full border border-[#f3d999]/55"
          />
          <Music2 className="h-[18px] w-[18px] stroke-[#fff8f4] stroke-[1.9]" />
          <span
            aria-hidden="true"
            className="absolute right-[3px] bottom-[3px] flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#e2b45c] bg-[#fff3f5] text-[#8a1538] shadow-sm"
          >
            {isMusicPlaying ? (
              <Pause className="h-[8px] w-[8px] fill-current stroke-current stroke-[2]" />
            ) : (
              <Play className="ml-px h-[8px] w-[8px] fill-current stroke-current stroke-[2]" />
            )}
          </span>
        </motion.button>
      )}

      {/* Main Wedding Invitation (Unlocked once Pull Rope / Tap Entry completes) */}
      {isOpened && (
        <motion.main
          key="hero-shell"
          initial={reduced ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0.01 : 1.95, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Unified Portrait Invitation Column (Hero + Families + Save the Date + Stories + Timeline + Thank You) */}
          <div className="relative z-10 mx-auto w-[min(100%,56.25vh)] supports-[height:100dvh]:w-[min(100%,56.25dvh)] portrait-tall:w-full overflow-x-clip bg-[#F5B9BC] shadow-[26px_0_58px_-18px_rgba(24,32,62,0.22),-26px_0_58px_-18px_rgba(24,32,62,0.22)]">
            {/* Stage 2: Romantic Wedding Illustration Hero with Continuous Coastal Wind & Live Crimson Typography */}
            <HeroSection isActive={isHeroReady} />

            {/* Stage 3: Scroll-Triggered Glowing Lantern Welcome Section */}
            <LanternRevealSection />
            <SaveTheDate />
            <OurStoriesSection />
            <WeddingTimelineSection />
            <ThankYouSection />
          </div>
        </motion.main>
      )}
    </div>
  );
};

export default App;
