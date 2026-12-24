import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollTrigger } from './gsap';
import { WEDDING_DETAILS } from './weddingDetails';
import { OpeningPage } from './components/opening/OpeningPage';
import { HeroSection } from './components/hero/HeroSection';
import { OurFamiliesSection } from './components/families/OurFamiliesSection';
import { OurJourneySection } from './components/journey/OurJourneySection';
import { ReceptionSection } from './components/reception/ReceptionSection';
import { MarriageSection } from './components/marriage/MarriageSection';
import { ThankYouSection } from './components/thankyou/ThankYouSection';
import {
  BackgroundMusicController,
  type BackgroundMusicHandle,
} from './components/audio/BackgroundMusicController';

/**
 * Invitation 21 — J. Luke Fernando & S. Esther Philominal
 * Section 1: Gothic Wedding Plaque Opening Page (wax seal break)
 * Section 2: Magenta Bougainvillea Chapel Hero Section
 * Section 3: Our Families & Parents' Blessing Section
 * Section 4: Our Journey — A Story of Us
 * Section 5: Reception Stationery & Police Community Hall
 * Section 6: Marriage Ceremony Sanctuary & Peter & Paul Church
 * Section 7: Closing Thank You Blessing & Website Footer
 */
export const App: React.FC = () => {
  const [isOpeningDone, setIsOpeningDone] = useState(false);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);
  const [isFamiliesActive, setIsFamiliesActive] = useState(false);
  const [isJourneyActive, setIsJourneyActive] = useState(false);
  const [isReceptionActive, setIsReceptionActive] = useState(false);
  const [isMarriageActive, setIsMarriageActive] = useState(false);
  const [isThankYouActive, setIsThankYouActive] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle>(null);

  // Prevent accidental page scrolling behind the sealed opening plaque before tap
  useEffect(() => {
    if (!isOpeningDone) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      ScrollTrigger.refresh();
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpeningDone]);

  const handleUnlockAudio = () => {
    musicRef.current?.unlockAndPlay();
  };

  const handleStartReveal = () => {
    setIsHeroRevealed(true);
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#240a14] isolate">
      {/* Shared fixed blurred ambient backdrop across wide desktop side margins */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Hero Bougainvillea Chapel blurred ambiance */}
        <img
          src={WEDDING_DETAILS.assets.heroChapelBg}
          alt=""
          draggable={false}
          className="h-full w-full scale-110 object-cover opacity-50 blur-2xl brightness-90 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2f0b18]/45 via-transparent to-[#1e070f]/65" />

        {/* Side margins shift smoothly to burgundy-rose oval exterior at Section 3 */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isFamiliesActive && !isJourneyActive && !isReceptionActive && !isMarriageActive && !isThankYouActive
              ? 'opacity-100'
              : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #521d2d 0%, #3d1421 55%, #260a13 100%)',
          }}
        >
          <img
            src={WEDDING_DETAILS.assets.familiesArchBg}
            alt=""
            draggable={false}
            className="h-full w-full scale-110 object-cover opacity-48 blur-2xl"
          />
        </div>

        {/* Side margins shift smoothly to sunlit blush-parchment for Our Journey & Reception */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            (isJourneyActive || isReceptionActive) && !isMarriageActive && !isThankYouActive
              ? 'opacity-100'
              : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #f0d7c4 0%, #cfa496 55%, #9c6e6e 100%)',
          }}
        >
          <img
            src={
              isReceptionActive
                ? WEDDING_DETAILS.assets.receptionBg
                : WEDDING_DETAILS.assets.journeyBg
            }
            alt=""
            draggable={false}
            className="h-full w-full scale-110 object-cover opacity-45 blur-2xl"
          />
        </div>

        {/* Side margins shift smoothly to cathedral sanctuary & velvet burgundy for Marriage */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isMarriageActive && !isThankYouActive ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #5e1729 0%, #3b0d19 55%, #1d050c 100%)',
          }}
        >
          <img
            src={WEDDING_DETAILS.assets.marriageSanctuaryBg}
            alt=""
            draggable={false}
            className="h-full w-full scale-110 object-cover opacity-40 blur-2xl"
          />
        </div>

        {/* Side margins warm softly to ivory parchment & burgundy sunset floral tone for Thank You */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isThankYouActive ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #e8c7ab 0%, #7d293b 62%, #2b0711 100%)',
          }}
        >
          <img
            src={WEDDING_DETAILS.assets.thankYouBg}
            alt=""
            draggable={false}
            className="h-full w-full scale-110 object-cover opacity-45 blur-2xl"
          />
        </div>
      </div>

      {/* Floating Background Music Controller */}
      <BackgroundMusicController
        ref={musicRef}
        audioUrl={WEDDING_DETAILS.assets.music}
        isOpened={isHeroRevealed}
      />

      {/* Step 1: Gothic Wedding Plaque Opening Overlay */}
      <OpeningPage
        details={WEDDING_DETAILS}
        isOpen={isOpeningDone}
        onUnlockAudio={handleUnlockAudio}
        onStartReveal={handleStartReveal}
        onOpenComplete={() => setIsOpeningDone(true)}
      />

      {/* Continuous Vertical Invitation Column — seamless inter-section transitions on all viewports */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="invitation-column relative z-10 mx-auto overflow-x-clip shadow-[0_0_110px_rgba(0,0,0,0.75)]"
      >
        <HeroSection
          details={WEDDING_DETAILS}
          isRevealed={isHeroRevealed}
          onScrollNext={() => scrollToSection('our-families')}
        />
        <OurFamiliesSection
          details={WEDDING_DETAILS}
          onActiveInViewChange={setIsFamiliesActive}
        />
        <OurJourneySection
          details={WEDDING_DETAILS}
          onActiveInViewChange={setIsJourneyActive}
        />
        <ReceptionSection
          details={WEDDING_DETAILS}
          onActiveInViewChange={setIsReceptionActive}
        />
        <MarriageSection
          details={WEDDING_DETAILS}
          onActiveInViewChange={setIsMarriageActive}
        />
        <ThankYouSection
          details={WEDDING_DETAILS}
          onActiveInViewChange={setIsThankYouActive}
          onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          onJumpToSection={scrollToSection}
        />
      </motion.main>
    </div>
  );
};

export default App;
