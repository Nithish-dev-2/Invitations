import React, { useState, useRef } from 'react';
import { OpeningPage } from './components/OpeningPage';
import { AudioPlayer } from './components/AudioPlayer';
import { HeroSection } from './components/HeroSection';
import { InvitationMessageSection } from './components/InvitationMessageSection';
import { CoupleSplitShutterSection } from './components/CoupleSplitShutterSection';
import { CelebrationSection } from './components/CelebrationSection';

export const App: React.FC = () => {
  // Start with opening screen closed; support ?open=true for quick inspection
  const [isOpen, setIsOpen] = useState<boolean>(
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
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log('Audio playback prevented:', err);
        });
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="w-full min-h-screen bg-[#120D09] text-[#F3E8DB] selection:bg-[#D4AF37]/30 selection:text-[#FFF] overflow-x-clip m-0 p-0 flex flex-col items-center">
      {/* Background Wedding Music Audio Element (User Provided Song) */}
      <audio
        ref={audioRef}
        src="/invitation-12/audio/background_music.mp3"
        loop
        preload="metadata"
      />

      {/* Opening Gate / Palace Entrance Page with "Open Invitation" button & Wax Monogram */}
      {!isOpen && (
        <OpeningPage
          onOpen={handleOpen}
          onToggleMusic={() => {
            const audio = audioRef.current;
            if (audio && !isPlaying) {
              audio
                .play()
                .then(() => setIsPlaying(true))
                .catch((e) => console.log('Audio autoplay prevented:', e));
            }
          }}
        />
      )}

      {/* Floating Audio Player (visible once invitation is opened) */}
      {isOpen && (
        <AudioPlayer isPlaying={isPlaying} onToggle={toggleAudio} />
      )}

      {/* Main Luxury Invitation Container */}
      <main className="w-full max-w-[500px] min-h-screen bg-[#17120E] shadow-[0_0_80px_rgba(0,0,0,0.85)] border-x border-[#D4AF37]/25 relative flex flex-col">
        {/* 1. Cinematic Hero Section with Couple & Nikkah Sanctuary */}
        <HeroSection isOpen={isOpen} isPlaying={isPlaying} onToggleAudio={toggleAudio} />

        {/* 2. The Invitation Frame (Monochrome Arabesque Arch Frame) */}
        <InvitationMessageSection />

        {/* 3. Screen-Cut Shutter Split Reveal + Save The Date + Unified Frosted Wedding Ceremony & Nikkah */}
        <CoupleSplitShutterSection />

        {/* 4. Final Celebration Section: "We can't wait to celebrate with you." */}
        <CelebrationSection />
      </main>
    </div>
  );
};

export default App;
