import React, { useState, useEffect, useRef } from 'react';
import { Pause, Play } from 'lucide-react';
import musicUrl from '../music-ishq.mp3';

interface AudioPlayerProps {
  isOpen: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isOpen }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(musicUrl);
    audio.loop = true;
    audio.volume = 0.6;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Try to start the music right away; browsers usually block that until the guest interacts,
  // so it also starts on their first tap, scroll or key press.
  useEffect(() => {
    if (!isOpen) return;
    const events = ['pointerdown', 'touchstart', 'keydown', 'wheel'] as const;
    const remove = () => events.forEach((ev) => window.removeEventListener(ev, start));
    function start(e?: Event) {
      // A first tap on the music button itself is handled by the button
      if ((e?.target as Element | null)?.closest?.('[data-audio-toggle]')) return;
      const audio = audioRef.current;
      if (!audio || !audio.paused) return remove();
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          remove();
        })
        .catch(() => {});
    }
    events.forEach((ev) => window.addEventListener(ev, start, { passive: true }));
    start();
    return remove;
  }, [isOpen]);

  // Stop the music as soon as the invitation is no longer the active view.
  useEffect(() => {
    const stopAudio = () => {
      const audio = audioRef.current;
      if (!audio || audio.paused) return;

      audio.pause();
      setIsPlaying(false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopAudio();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', stopAudio);
    window.addEventListener('pagehide', stopAudio);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', stopAudio);
      window.removeEventListener('pagehide', stopAudio);
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log('Error playing audio:', err);
        });
    }
  };

  if (!isOpen) return null; // Show audio button only after invitation is opened

  return (
    <div className="fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-50">
      <button
        data-audio-toggle
        onClick={toggleAudio}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#1c120c]/80 backdrop-blur-md border border-[#d4af37]/50 text-[#f3e5ab] text-[10px] font-cormorant tracking-wider shadow-lg hover:border-[#ffd700] hover:scale-105 transition-all duration-300 group cursor-pointer"
        title={isPlaying ? "Mute Background Music" : "Play Background Music"}
      >
        <span className="relative flex h-2 w-2">
          {isPlaying && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75"></span>
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? 'bg-[#d4af37]' : 'bg-gray-400'}`}></span>
        </span>

        {isPlaying ? (
          <>
            <Pause className="w-4 h-4 text-[#d4af37]" />
            <span className="hidden sm:inline font-medium">MUSIC ON</span>
          </>
        ) : (
          <>
            <Play className="w-4 h-4 text-gray-400 group-hover:text-[#d4af37]" />
            <span className="hidden sm:inline font-medium text-gray-300 group-hover:text-[#f3e5ab]">PLAY MUSIC</span>
          </>
        )}
      </button>
    </div>
  );
};
