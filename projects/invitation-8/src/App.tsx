import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { OpeningEnvelopeSection } from './sections/OpeningEnvelopeSection';
import { HeroSection } from './sections/HeroSection';
import { InvitationSection } from './sections/InvitationSection';
import { EventTimelineSection } from './sections/EventTimelineSection';
import { GallerySection } from './sections/GallerySection';
import { DressCodeSection } from './sections/DressCodeSection';
import { ReceptionSection } from './sections/ReceptionSection';
import { VenueSection } from './sections/VenueSection';
import { RSVPSection } from './sections/RSVPSection';
import { QuestionnaireSection } from './sections/QuestionnaireSection';
import { FooterSection } from './sections/FooterSection';
import { MusicPlayer } from './components/MusicPlayer';

export const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(() => {
    return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('open');
  });

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Lock body & document scroll while opening envelope is visible
  useEffect(() => {
    if (!isEnvelopeOpen) {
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

  return (
    <div className="relative min-h-screen w-full bg-[#321D20] text-[#321D20] font-sans selection:bg-[#B86670]/30 selection:text-[#6F2335]">

      {/* 0. Opening Cover Page: Romantic Burgundy Wax Seal Envelope (Gated overlay, only changes after clicking the button) */}
      <AnimatePresence>
        {!isEnvelopeOpen && (
          <OpeningEnvelopeSection
            isOpen={isEnvelopeOpen}
            onOpen={handleOpenEnvelope}
          />
        )}
      </AnimatePresence>

      {/* Minimal Floating Music Player in Top Right */}
      <MusicPlayer isStarted={isEnvelopeOpen} />

      {/* Main Single-Column Wedding Invitation Canvas */}
      <main className="relative z-10 w-full max-w-2xl mx-auto shadow-[0_0_60px_rgba(0,0,0,0.6)] bg-[#F4E7DF] overflow-hidden min-h-screen">
        {/* 1. Hero Section: Couple portrait, names, date, scroll indicator (Animations trigger on reveal) */}
        <HeroSection isStarted={isEnvelopeOpen} key={isEnvelopeOpen ? 'hero-active' : 'hero-standby'} />

        {/* 2. Invitation Section: Warm ivory letter with couple signature */}
        <InvitationSection />

        {/* 3. Event Timeline Section: Vertical icons and time nodes */}
        <EventTimelineSection />

        {/* 4. Gallery Section: Polaroid photo memories (Together, The little things, Always us) */}
        <GallerySection />

        {/* 5. Dress Code Section: Burgundy section with 4 color swatches */}
        <DressCodeSection />

        {/* 6 & 7. Reception & Venue Combined Section: Unified sunset wedding scene background */}
        <section
          id="reception"
          className="relative z-20 w-full overflow-visible select-none -mt-[46px] sm:-mt-[62px]"
          aria-label="Candlelit Wedding Reception and Sunset Venue"
        >
          <div className="relative w-full aspect-[725/2169] overflow-visible">
            {/* Layer 1: Unified High-Resolution Background */}
            <motion.img decoding="async"
              src="/invitation-8/assets/open-sunset-sky-wedding-scene.webp"
              alt="Candlelit wedding reception banquet and sunset wedding aisle at Rosewood Manor Estate"
              className="absolute inset-0 w-full h-full object-cover object-top filter brightness-[0.99] contrast-[1.02]"
              initial={{ scale: 1.02, opacity: 0.95 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              loading="lazy"
            />

            {/* 6. Reception Section: Paper panel headings */}
            <ReceptionSection />

            {/* 7. Venue Section: 3 Amenities hotspots & View Directions button */}
            <VenueSection />
          </div>
        </section>

        {/* 8. RSVP Section: Full interactive accessible confirmation form */}
        <RSVPSection />

        {/* 10. Questionnaire Section: Guest song suggestions & travel preferences */}
        <QuestionnaireSection />

        {/* 11. Footer Section: Closing blessing, monogram, and bottom-right florals */}
        <FooterSection />
      </main>
    </div>
  );
};

export default App;
