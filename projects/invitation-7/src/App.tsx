import React, { useState } from 'react';
import { OpeningScreen } from './components/OpeningScreen';
import { WeddingHero } from './components/WeddingHero';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { InvitationCountdownScene } from './components/InvitationCountdownScene';
import { WeddingTimeline } from './components/WeddingTimeline';
import { VenueSection } from './components/VenueSection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { WeddingFooter } from './components/WeddingFooter';
import { WeddingScene } from './components/WeddingScene';
import { AudioPlayer } from './components/AudioPlayer';
import { audioManager } from './utils/audioManager';

export const App: React.FC = () => {
  const [isOpeningCompleted, setIsOpeningCompleted] = useState(false);
  const [isHeroRevealStarted, setIsHeroRevealStarted] = useState(false);

  return (
    <main className="min-h-screen bg-[#070c16] text-[#f7f5ed] flex flex-col items-center justify-start relative w-full overflow-x-clip">
      {/* Background Wedding Music Player (visible only once opening page is completed) */}
      {isOpeningCompleted && <AudioPlayer />}

      {/* Animated Opening Screen Overlay (Mounted above the ready, stable hero) */}
      {!isOpeningCompleted && (
        <OpeningScreen
          groom="Daniel"
          bride="Grace"
          onStart={() => audioManager.play()}
          onRevealStart={() => setIsHeroRevealStarted(true)}
          onComplete={() => {
            setIsHeroRevealStarted(true);
            setIsOpeningCompleted(true);
          }}
        />
      )}

      {/* Main Continuous Wedding Scene */}
      <WeddingScene maxWidthClass="max-w-[480px]">
        {/* Section 1: Mobile Hero with continuous vertical parallax */}
        <WeddingHero startReveal={isHeroRevealStarted || isOpeningCompleted} />

        {/* Section 2: Animated Save The Date with Ivory Floral Convertible */}
        <SaveTheDateSection
          carImage="/invitation-7/assets/save-the-date/car.webp"
          brideName="Grace"
          groomName="Daniel"
          weddingDate={{
            day: '24th',
            month: 'April',
            year: '2027',
            weekday: 'Saturday',
            subtitle: 'For the wedding celebration of',
            location: "St. Mary's Cathedral",
          }}
        />

        {/* Section 3 & 4: Continuous Invitation & Countdown Shared Scene */}
        <InvitationCountdownScene />

        {/* Section 5: Wedding Timeline Schedule */}
        <WeddingTimeline />

        {/* Section 6: Beach Wedding Stage Venue & Location */}
        <VenueSection />

        {/* Section 7: Romantic Polaroid Moments Gallery */}
        <GallerySection />

        {/* Section 8: Interactive Envelope RSVP Section */}
        <RsvpSection />

        {/* Section 9: Wedding Footer Scene */}
        <WeddingFooter brideName="Grace" groomName="Daniel" />
      </WeddingScene>
    </main>
  );
};

export default App;
