import React, { useState, useRef } from 'react';
import { OpeningPage } from './components/OpeningPage';
import { AudioPlayer } from './components/AudioPlayer';
import { FallingPetalsOverlay } from './components/FallingPetalsOverlay';
import { HeroSection } from './components/HeroSection';
import { WelcomeSection } from './components/WelcomeSection';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { TimelineSection } from './components/TimelineSection';
import { VenueSection } from './components/VenueSection';
import { BeOurGuestSection } from './components/BeOurGuestSection';

export const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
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
        console.log('Audio play prevented:', err);
      });
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReopen = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen bg-[#120603] text-[#342415] selection:bg-[#C9A84C]/30 selection:text-[#2A180B] overflow-x-hidden m-0 p-0 flex flex-col items-center">
      {/* Background Wedding Music Audio Element */}
      <audio
        ref={audioRef}
        src="/invitation-11/audio/background_music.mp3"
        loop
        preload="metadata"
      />

      {/* Opening Page — Moonlit Pavilion with "Open Invitation" button */}
      {!isOpen && (
        <OpeningPage
          onOpen={handleOpen}
          onToggleMusic={() => {
            const audio = audioRef.current;
            if (audio && !isPlaying) {
              audio.play().then(() => setIsPlaying(true)).catch((e) => console.log('Audio autoplay prevented:', e));
            }
          }}
        />
      )}

      {/* Floating Audio Player (visible after opening) */}
      {isOpen && (
        <AudioPlayer isPlaying={isPlaying} onToggle={toggleAudio} />
      )}

      {/* Main Luxury Invitation Container - Full bleed without borders or gutters */}
      <main className="invitation-page w-full min-h-screen relative flex flex-col m-0 p-0 max-w-none">
        {/* Continuous Slow Falling Petals & Golden Glitters (Never stops across sections) */}
        {isOpen && <FallingPetalsOverlay />}

        {/* Hero Section — Grand Staircase with RAM & SITA */}
        <HeroSection
          isOpen={isOpen}
          audioRef={audioRef}
          isPlaying={isPlaying}
          onToggleAudio={toggleAudio}
        />

        {/* Welcome Section (Seamless atmospheric amber transition directly from Hero) */}
        <WelcomeSection />

        {/* Save The Date & Royal November 2026 Calendar Section (Seamlessly merged with Welcome) */}
        <SaveTheDateSection />

        {/* Ram & Sita Sacred Wedding Timeline Section (Golden Aisle, Distant Devotion) */}
        <TimelineSection />

        {/* Venue Section & Map (Mithila Marriage Hall) */}
        <VenueSection />

        {/* Royal Guest Invitation ("Be Our Guest" - Ram & Sita in Palace Glow) — Final Section */}
        <BeOurGuestSection />
      </main>
    </div>
  );
};

export default App;
