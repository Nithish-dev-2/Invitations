import { useState, useEffect, useMemo, useRef } from 'react';
import { OpeningInvitation } from './components/opening/OpeningInvitation';
import { AudioPlayer } from './components/AudioPlayer';
import { audioManager } from './utils/audioManager';
import { Hero } from './components/Hero';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { SacredInvitationSection } from './components/SacredInvitationSection';
import { WelcomeArch } from './components/WelcomeArch';
import { Countdown } from './components/Countdown';
import { GallerySection } from './components/GallerySection';
import { Timeline } from './components/Timeline';
import { Venue } from './components/Venue';
import { DressCode } from './components/DressCode';
import { RsvpSection } from './components/RsvpSection';
import { WeddingFooter } from './components/WeddingFooter';

import { OrnamentalDivider } from './components/OrnamentalDivider';

// Wedding metadata
const wedding = {
  brideName: 'Jasmine',
  groomName: 'Peter',
  dateLabel: '20 JUNE 2027',
  dateISO: '2027-06-20',
  eyebrow: 'THE WEDDING OF',
  line: 'A lifetime of love begins here.',
};

// Section visibility toggles (set to true to restore anytime)
const SHOW_WELCOME_ARCH = false; // "With Open Hearts" card
const SHOW_GALLERY = true;       // Photo Gallery carousel
const SHOW_DRESS_CODE = false;   // "Garden Elegance" Attire & Details guide
const SHOW_RSVP = false;         // "Will You Join Our Celebration?" RSVP form

export default function App() {
  const [isOverlayRemoved, setIsOverlayRemoved] = useState(false);
  const [startHeroReveal, setStartHeroReveal] = useState(false);
  const replayKey = 0;
  const heroHeadingRef = useRef<HTMLHeadingElement>(null);
  const assetBase = `${import.meta.env.BASE_URL}assets/navy-vows`;

  // Stable memoized hero ready promise resolving after hero/cloud images decode
  const heroReadyPromise = useMemo(() => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') {
      return Promise.resolve();
    }
    const heroAssets = [
      '/invitation-6/assets/navy-vows/01-background.webp',
      '/invitation-6/assets/navy-vows/02-road.webp',
      '/invitation-6/assets/navy-vows/09-cloud-reveal-left.webp',
      '/invitation-6/assets/navy-vows/10-cloud-reveal-right.webp',
    ];
    return Promise.allSettled(
      heroAssets.map((url) => {
        const img = new Image();
        img.src = url;
        return img.decode().catch(() => false);
      })
    );
  }, []);

  useEffect(() => {
    // Lock scroll until guest enters the invitation
    document.body.style.overflow = isOverlayRemoved ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOverlayRemoved]);

  function handleOpenStart() {
    audioManager.play();
  }

  function handleOpenComplete() {
    setIsOverlayRemoved(true);
    setStartHeroReveal(true);
    // Focus hero heading after opening completes
    setTimeout(() => {
      heroHeadingRef.current?.focus();
    }, 100);
  }

  return (
    <>
      {/* 1. Fullscreen Opening Overlay Gate with Wax Seal & Dissolve Engine */}
      {!isOverlayRemoved && (
        <OpeningInvitation
          key={replayKey}
          bride={wedding.brideName}
          groom={wedding.groomName}
          assetBase="/invitation-6/wedding-opening/"
          heroReady={heroReadyPromise}
          onOpenStart={handleOpenStart}
          onOpenComplete={handleOpenComplete}
        />
      )}

      {/* 2. Persistent Floating Audio Control Pill (visible once opening is completed) */}
      {isOverlayRemoved && <AudioPlayer />}

      <main
        className="mx-auto w-full max-w-[560px] bg-[#061220] shadow-[0_0_80px_rgba(0,0,0,0.85)] min-h-screen"
        inert={!isOverlayRemoved}
      >
        {/* 1. Navy Vows Hero with Parting Clouds, Rising Church & Couple, and Gentle Wind Sway */}
        <Hero
          {...wedding}  
          key={replayKey}
          assetBase={assetBase}
          startReveal={startHeroReveal}
          revealKey={replayKey}
        />

        {/* 2. Animated Scroll-Driven Save The Date Section */}
        <SaveTheDateSection
          brideName={wedding.brideName}
          groomName={wedding.groomName}
          weddingDate={{
            day: '20',
            month: 'JUNE',
            year: '2027',
            weekday: 'Sunday',
            location: 'Valldemossa, Mallorca',
          }}
        />

        {/* Royal Ornamental Border Divider */}
        <OrnamentalDivider />

        {/* 3. Sacred Invitation Section with Animated Couple, Wind-Sway Florals & Floating Petals */}
        <SacredInvitationSection />

        {/* Royal Ornamental Border Divider */}
        <OrnamentalDivider />

        {/* 4. Welcome Arch with Florals & Calendar Action (Hidden - set SHOW_WELCOME_ARCH = true to restore) */}
        {SHOW_WELCOME_ARCH && (
          <>
            <WelcomeArch
              assetBase={assetBase}
              brideName={wedding.brideName}
              groomName={wedding.groomName}
            />
            <OrnamentalDivider />
          </>
        )}

        {/* 5. Live Countdown & Calendar */}
        <Countdown />

        {/* Royal Ornamental Border Divider */}
        <OrnamentalDivider />

        {/* 6. Wedding Photo Gallery (Hidden - set SHOW_GALLERY = true to restore) */}
        {SHOW_GALLERY && (
          <>
            <GallerySection />
            <OrnamentalDivider />
          </>
        )}

        {/* 7. Order of Events Itinerary */}
        <Timeline />

        {/* Royal Ornamental Border Divider */}
        <OrnamentalDivider />

        {/* 8. Sanctuary & Location Details */}
        <Venue />

        {/* Royal Ornamental Border Divider */}
        <OrnamentalDivider />

        {/* 9. Attire & Color Palette Guide (Hidden - set SHOW_DRESS_CODE = true to restore) */}
        {SHOW_DRESS_CODE && (
          <>
            <DressCode />
            <OrnamentalDivider />
          </>
        )}

        {/* 10. Interactive RSVP Form (Hidden - set SHOW_RSVP = true to restore) */}
        {SHOW_RSVP && (
          <>
            <RsvpSection />
            <OrnamentalDivider />
          </>
        )}

        {/* 8. Finale Wedding Footer: Starlit Lakeside Embrace, Crescent Moon & All Are Welcome */}
        <WeddingFooter
          brideName={wedding.brideName}
          groomName={wedding.groomName}
          dateLabel={wedding.dateLabel}
        />
      </main>
    </>
  );
}
