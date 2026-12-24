import React, { useEffect, useRef, useState } from 'react';
import { VolumeX } from 'lucide-react';

interface BackgroundMusicControllerProps {
  audioUrl: string;
  isOpened?: boolean;
}

export const BackgroundMusicController: React.FC<BackgroundMusicControllerProps> = ({ audioUrl, isOpened = true }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isOpened) return;

    // Create the looping invitation soundtrack.
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.5;
    audio.preload = 'auto';
    audio.src = audioUrl;

    audioRef.current = audio;

    const attemptPlay = () => {
      if (!document.hidden && audioRef.current && audioRef.current.paused) {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
            cleanupListeners();
          })
          .catch((err) => {
            console.log("Autoplay waiting for user gesture...", err);
            setIsPlaying(false);
          });
      }
    };

    const cleanupListeners = () => {
      document.removeEventListener('pointerdown', attemptPlay);
      document.removeEventListener('keydown', attemptPlay);
    };

    attemptPlay();
    document.addEventListener('pointerdown', attemptPlay);
    document.addEventListener('keydown', attemptPlay);

    return () => {
      cleanupListeners();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioUrl, isOpened]);

  // Stop the music whenever the visitor leaves or switches away from this tab.
  useEffect(() => {
    const stopMusic = () => {
      audioRef.current?.pause();
      setIsPlaying(false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopMusic();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', stopMusic);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', stopMusic);
    };
  }, []);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => console.error("Error playing audio:", err));
    }
  };

  if (!isOpened) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center">
      {/* Floating Compact Music Button (No Glow Effect) */}
      <button
        onClick={togglePlay}
        className="background-music-button w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-[#FDFBF7]/90 backdrop-blur-md border border-[#C9A46A]/50 shadow-sm hover:bg-[#FDFBF7] transition-all duration-200 transform active:scale-95 cursor-pointer"
        aria-label="Toggle Background Music"
        title={isPlaying ? "Mute Music" : "Play Music"}
      >
        {isPlaying ? (
          <div className="flex items-center gap-[2px] h-3 px-0.5">
            <span className="w-[2px] bg-[#8B6508] rounded-full animate-[bounce_1s_infinite_100ms] h-full" />
            <span className="w-[2px] bg-[#8B6508] rounded-full animate-[bounce_1s_infinite_300ms] h-[60%]" />
            <span className="w-[2px] bg-[#8B6508] rounded-full animate-[bounce_1s_infinite_200ms] h-[80%]" />
          </div>
        ) : (
          <VolumeX className="w-4 h-4 text-[#8B6508]/60" />
        )}
      </button>
    </div>
  );
};
