import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicPlayerProps {
  autoPlayTrigger: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current) {
      audioRef.current.volume = 0.5;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay policy prevented playback, wait for user interaction
            setIsPlaying(false);
          });
      }
    }
  }, [autoPlayTrigger]);

  // Turn audio off when the tab is switched, minimised or the page is closed
  useEffect(() => {
    const stop = () => {
      audioRef.current?.pause();
      setIsPlaying(false);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', stop);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', stop);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(console.warn);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/invitation-9/opening-ambient.mp3"
        loop
        preload="none" // 2.5 MB track must not compete with the opening/hero images
      />

      <div className="fixed top-4 right-4 sm:top-5 sm:right-5 z-40 select-none">
        <button
          type="button"
          onClick={togglePlay}
          className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#082F24]/90 hover:bg-[#0C382C] backdrop-blur-md border border-[#D4AF37]/80 hover:border-[#FFE8AC] text-[#FAF6EF] shadow-[0_4px_16px_rgba(0,0,0,0.35)] transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label={isPlaying ? 'Mute Background Audio' : 'Play Background Audio'}
          title={isPlaying ? 'Mute Music' : 'Play Music'}
        >
          {/* Subtle pulse ring while playing */}
          {isPlaying && (
            <span className="absolute inset-0 rounded-full bg-[#D4AF37]/25 animate-ping opacity-30 pointer-events-none" />
          )}

          {/* Exactly one icon at a time */}
          {isPlaying ? (
            <Volume2 className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#FAF6EF]" />
          ) : (
            <VolumeX className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#FAF6EF]/75" />
          )}
        </button>
      </div>
    </>
  );
};
