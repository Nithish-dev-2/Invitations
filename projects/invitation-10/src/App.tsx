import React, { useState, useRef } from 'react';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { AudioPlayer } from './components/AudioPlayer';
import { HeroSection } from './components/HeroSection';
import { WelcomeSection } from './components/WelcomeSection';
import { ScratchRevealSection } from './components/ScratchRevealSection';
import { SacredAnnouncement } from './components/SacredAnnouncement';
import { VenueSection } from './components/VenueSection';
import { TimelineSection } from './components/TimelineSection';
import { RsvpSection } from './components/RsvpSection';
import { BestWishesSection } from './components/BestWishesSection';
import { WeddingFooter } from './components/WeddingFooter';
import { FlyingDoves } from './components/FlyingDoves';

export const App: React.FC = () => {
  // Start with opening screen closed so user experiences the opening gate first, support ?open=true for inspection
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState<boolean>(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('open') === 'true'
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Audio play prevented:", err);
      });
    }
  };

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReopenEnvelope = () => {
    setIsEnvelopeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#1F1510] flex justify-center text-[#342415] selection:bg-[#B78A57]/30 selection:text-[#2A180B] overflow-x-hidden">
      {/* Ethereal Flying White Doves Global Animation Layer */}
      <FlyingDoves />

      {/* Background Wedding Music Audio Element */}
      <audio
        ref={audioRef}
        src="/invitation-10/audio/background_music.mp3"
        loop
        preload="metadata"
      />

      {/* GSAP 3D Wedding Opening Gate with S & K Burgundy Wax Seal */}
      {!isEnvelopeOpen && (
        <EnvelopeOpening
          isOpen={isEnvelopeOpen}
          onOpen={handleOpenEnvelope}
          onToggleMusic={() => {
            const audio = audioRef.current;
            if (audio && !isPlaying) {
              audio.play().then(() => setIsPlaying(true)).catch((e) => console.log('Audio autoplay prevented:', e));
            }
          }}
        />
      )}

      {/* Minimal Sticky Theme-Integrated Floating Audio Player */}
      {isEnvelopeOpen && (
        <AudioPlayer isPlaying={isPlaying} onToggle={toggleAudio} />
      )}

      {/* Main Luxury Invitation Container with Smooth Palette Continuation */}
      <main className="w-full max-w-[500px] min-h-screen bg-[#FBEADC] shadow-[0_0_80px_rgba(0,0,0,0.7)] border-x border-[#C69F54]/25 relative flex flex-col">
        {/* Full Viewport Cinematic Video Hero Section */}
        <HeroSection
          audioRef={audioRef}
          isPlaying={isPlaying}
          onToggleAudio={toggleAudio}
        />

        {/* Welcome Section - Seamless continuation from Hero */}
        <WelcomeSection />

        {/* Interactive Scratch to Reveal Wedding Date & Live Countdown */}
        <ScratchRevealSection />

        {/* Sacred Nuptial Mass Announcement Card */}
        <SacredAnnouncement />

        {/* Venue Section & Map */}
        <VenueSection />

        {/* Order of Holy Matrimony Timeline */}
        <TimelineSection />

        {/* Interactive RSVP Section */}
        <RsvpSection />

        {/* Best Wishes & Warm Blessings Guest Book Carousel */}
        <BestWishesSection />

        {/* Wedding Footer with Re-seal Option */}
        <WeddingFooter onReopenEnvelope={handleReopenEnvelope} />
      </main>
    </div>
  );
};

export default App;
