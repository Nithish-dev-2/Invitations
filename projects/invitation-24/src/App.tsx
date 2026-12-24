import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OpeningPage } from './components/OpeningPage';
import TempleWater from './temple-water/TempleWater';
import OurFamilies from './families/OurFamilies';
import { CelebrationsStatic } from './celebrations/CelebrationsSection';
import { VenueAndThankYouReduced } from './venue/VenueAndThankYou';

gsap.registerPlugin(ScrollTrigger);

/**
 * Invitation 24 — Karthik & Ananya
 * 1. Opening Cover (<OpeningPage />): Fullscreen 3D parallax cover with "Tap to Open"
 * 2. Hero Section (<TempleWater />): Scroll-driven temple reflection pond, doorway & Welcome,
 *    followed seamlessly by the 2D courtyard turn into Our Families & Celebrations
 * 3. Venue & Finale (<VenueAndThankYou />): Scroll-driven mandap Venue + reverse doorway pullback
 *    to the sunlit lotus pond & Thank You signature
 */
export const App: React.FC = () => {
  const skipOpening =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).has('open');

  const [isOpened, setIsOpened] = useState(skipOpening);
  const [heroRevealReady, setHeroRevealReady] = useState(skipOpening);
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Lock page scroll while the interactive Tap-to-Open cover is active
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

  const handleOpen = () => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    // Trigger hero calligraphy reveal immediately as the cover exits — no empty water pause
    setIsOpened(true);
    setHeroRevealReady(true);
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#e4f2fc] isolate">
      {/* Ambient backdrop flanking the portrait column on wide desktop screens */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <img
          src={isOpened ? '/invitation-24/temple-water/water.webp' : '/invitation-24/assets/opening/sky.webp'}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-55 blur-2xl"
        />
        <div className="absolute inset-0 bg-[#dff0fb]/45" />
      </div>

      {/* Centered mobile-first portrait column (edge-to-edge on mobile phones, portrait frame on desktop) */}
      <div className="relative mx-auto min-h-[100dvh] w-[min(100%,56.25dvh)] max-sm:w-full portrait-tall:w-full shadow-[0_24px_64px_rgba(24,58,86,0.22)]">
        {/* Mount TempleWater behind OpeningPage so WebGL pond & images paint before user clicks Open */}
        <main aria-hidden={!isOpened} inert={!isOpened ? true : undefined}>
          <TempleWater
            first="Karthik"
            second="Ananya"
            revealReady={heroRevealReady}
            panDistance={prefersReducedMotion ? 0 : 1.1}
            celebrationsDistance={prefersReducedMotion ? 0 : 1.1}
            venueDistance={prefersReducedMotion ? 0 : 1.35}
          />
          {prefersReducedMotion && (
            <>
              <OurFamilies animate={false} />
              <CelebrationsStatic />
              <VenueAndThankYouReduced />
            </>
          )}
        </main>

        <AnimatePresence>
          {!isOpened && (
            <motion.div
              key="opening-cover"
              initial={false}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 1.16,
                      filter: 'blur(12px) brightness(1.08)',
                      transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              style={{ transformOrigin: '81.5% 83.5%' }}
              className="fixed inset-y-0 inset-x-0 mx-auto z-40 h-[100dvh] w-[min(100%,56.25dvh)] max-sm:w-full portrait-tall:w-full overflow-hidden will-change-[transform,opacity,filter]"
            >
              <OpeningPage
                groomName="Karthik"
                brideName="Ananya"
                isOpened={isOpened}
                onOpen={handleOpen}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
