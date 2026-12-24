import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollTrigger } from './gsap';
import { WEDDING_DETAILS } from './weddingDetails';
import { OpeningPage } from './components/opening/OpeningPage';
import { HeroSection } from './components/hero/HeroSection';
import { LetterMessageSection } from './components/letter/LetterMessageSection';
import { SaveTheDateSection } from './components/save-the-date/SaveTheDateSection';
import { OurGallerySection } from './components/gallery/OurGallerySection';
import { ThankYouSection } from './components/thank-you/ThankYouSection';
import { RetroAudioToggle } from './components/audio/RetroAudioToggle';

/**
 * Invitation 20 — Step 1 (OpeningPage) -> Step 2 (HeroSection) -> Step 3 (LetterMessageSection) -> Step 4 (SaveTheDateSection) -> Step 5 (OurGallerySection) -> Step 6 (ThankYouSection).
 */
export const App: React.FC = () => {
  const skipOpening =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).has('open') ||
      new URLSearchParams(window.location.search).has('hero'));

  const [isOpeningDone, setIsOpeningDone] = useState(skipOpening);
  const [heroRevealed, setHeroRevealed] = useState(skipOpening);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isGalleryActive, setIsGalleryActive] = useState(false);
  const [isThankYouActive, setIsThankYouActive] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRafRef = useRef<number | null>(null);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const startWeddingMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    cancelFade();
    try {
      audio.volume = 0.08;
    } catch {
      // iOS Safari locks volume as read-only
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }

    const targetVolume = 0.72;
    const duration = 1200;
    const startedAt = performance.now();
    const stepVolume = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      try {
        audio.volume = 0.08 + (targetVolume - 0.08) * progress;
      } catch {
        // Ignore read-only volume on mobile browsers
      }
      if (progress < 1 && !audio.paused) {
        fadeRafRef.current = requestAnimationFrame(stepVolume);
      } else {
        fadeRafRef.current = null;
      }
    };
    fadeRafRef.current = requestAnimationFrame(stepVolume);
  }, [cancelFade]);

  const toggleWeddingMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelFade();
    if (audio.paused) {
      try {
        audio.volume = 0.72;
      } catch {
        // Ignore read-only volume
      }
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      audio.pause();
    }
  }, [cancelFade]);

  useEffect(() => cancelFade, [cancelFade]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    if (!isOpeningDone) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 220);
      return () => window.clearTimeout(id);
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpeningDone]);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <div className="relative min-h-[100svh] w-full bg-[#0d2d10] isolate">
      {/* Ambient blurred backdrop filling side space smoothly across all desktop & zoom viewports */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={WEDDING_DETAILS.assets.heroBg}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-55 blur-2xl brightness-90 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b2a0d]/45 via-[#18381d]/20 to-[#07210a]/65" />

        {/* Extend warm cream side margins when guest scrolls to Our Gallery on desktop */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isGalleryActive && !isThankYouActive ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #f5cf97 0%, #ecc285 52%, #dfb074 100%)',
          }}
        >
          <img
            src={WEDDING_DETAILS.assets.galleryBg}
            alt=""
            className="h-full w-full scale-110 object-cover opacity-40 blur-2xl"
          />
        </div>

        {/* Shift wide-desktop side margins smoothly into warm moonlit twilight dusk at Thank You */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isThankYouActive ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'linear-gradient(to bottom, #d49c5d 0%, #242f3b 46%, #1f1712 82%, #17110d 100%)',
          }}
        >
          <img
            src={WEDDING_DETAILS.assets.thankYouBg}
            alt=""
            className="h-full w-full scale-110 object-cover opacity-50 blur-2xl"
          />
        </div>
      </div>

      {/* Step 1: Opening Splash Gate */}
      <OpeningPage
        details={WEDDING_DETAILS}
        isOpen={isOpeningDone}
        onUnlockAudio={startWeddingMusic}
        onStartReveal={() => setHeroRevealed(true)}
        onOpenComplete={() => {
          setHeroRevealed(true);
          setIsOpeningDone(true);
        }}
      />

      {/* Step 2+: Main Vertical Invitation Column — 100% width×height on portrait phones, full-height 9:16 column on desktop */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        inert={!isOpeningDone ? true : undefined}
        className="invitation-column relative z-10 mx-auto overflow-x-clip shadow-[0_0_110px_rgba(0,0,0,0.72)]"
      >
        <HeroSection details={WEDDING_DETAILS} isRevealed={heroRevealed} />
        <LetterMessageSection details={WEDDING_DETAILS} />
        <SaveTheDateSection details={WEDDING_DETAILS} />
        <OurGallerySection
          details={WEDDING_DETAILS}
          onActiveInViewChange={setIsGalleryActive}
        />
        <ThankYouSection
          details={WEDDING_DETAILS}
          onActiveInViewChange={setIsThankYouActive}
        />
      </motion.main>

      {/* Looping Wedding Soundtrack */}
      <audio
        ref={audioRef}
        src={WEDDING_DETAILS.assets.music}
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onEnded={() => setIsMusicPlaying(false)}
      />

      {/* Unique 90s Cassette Play/Pause Controller */}
      <RetroAudioToggle
        visible={heroRevealed || isOpeningDone}
        isPlaying={isMusicPlaying}
        onToggle={toggleWeddingMusic}
      />
    </div>
  );
};

export default App;
