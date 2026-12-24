import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Music } from 'lucide-react';

interface MusicPlayerProps {
  isStarted?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isStarted = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize romantic wedding audio instance
    const audio = new Audio();
    audio.preload = 'none'; // don't let the track compete with the opening/hero images
    audio.src = '/invitation-8/assets/romantic-wedding-music.mp3';
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    // Turn audio off when the tab is switched, minimised or the page is closed
    const stop = () => {
      audio.pause();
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
      audio.pause();
      audio.src = '';
    };
  }, []);

  useEffect(() => {
    if (isStarted && audioRef.current) {
      // Activates automatically after opening screen opened
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.debug('Autoplay prevented or interrupted:', err);
            setIsPlaying(false);
          });
      }
    }
  }, [isStarted]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((e) => console.debug('Playback error:', e));
    }
  };

  if (!isStarted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 select-none"
    >
      <motion.button
        type="button"
        onClick={togglePlay}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        title={isPlaying ? 'Mute background music' : 'Play background music'}
        aria-label={isPlaying ? 'Mute background music' : 'Unmute background music'}
        className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#2A080F]/70 hover:bg-[#2A080F]/90 backdrop-blur-md border border-[#D8B17C]/60 hover:border-[#D8B17C] shadow-[0_4px_16px_rgba(0,0,0,0.35)] flex items-center justify-center text-[#D8B17C] cursor-pointer transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B17C]"
      >
        {/* Subtle pulsing glow ring when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full bg-[#D8B17C]/25 animate-ping opacity-35 pointer-events-none duration-1000" />
        )}

        {/* Minimal Music symbol / Mute symbol */}
        {isPlaying ? (
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Music className="w-4 h-4 text-[#D8B17C] group-hover:scale-105 transition-transform" />
            </motion.div>
          </div>
        ) : (
          <div className="relative flex items-center justify-center">
            <Music className="w-4 h-4 text-[#D8B17C]/40" />
            {/* Minimal diagonal slash line indicating muted */}
            <span className="absolute w-[18px] h-[1.5px] bg-[#D8B17C]/80 rotate-45 pointer-events-none rounded-full" />
          </div>
        )}
      </motion.button>
    </motion.div>
  );
};

export default MusicPlayer;
