import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/invitation-4/music.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current && !isPlaying) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log('Autoplay deferred:', err));
    }
  }, [autoPlayTrigger]);

  const toggleSound = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log('Play error:', err));
    }
  };

  return (
    <button
      id="floating-audio-btn"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0C1B2E]/90 hover:bg-[#163558] border border-[#C5A059] shadow-lg backdrop-blur-sm flex items-center justify-center text-[#F8E3B0] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      onClick={toggleSound}
      type="button"
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      title={isPlaying ? 'Mute background music' : 'Play background music'}
    >
      {isPlaying ? (
        <div className="flex items-end justify-center gap-[2px] h-3 w-3 pb-0.5">
          <motion.span
            animate={{ height: ['25%', '90%', '35%'] }}
            transition={{ repeat: Infinity, duration: 0.75, ease: 'easeInOut' }}
            className="w-[1.5px] bg-[#F8E3B0] rounded-full"
          />
          <motion.span
            animate={{ height: ['80%', '30%', '95%'] }}
            transition={{ repeat: Infinity, duration: 0.65, ease: 'easeInOut', delay: 0.15 }}
            className="w-[1.5px] bg-[#F8E3B0] rounded-full"
          />
          <motion.span
            animate={{ height: ['35%', '95%', '25%'] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut', delay: 0.3 }}
            className="w-[1.5px] bg-[#F8E3B0] rounded-full"
          />
        </div>
      ) : (
        <VolumeX className="w-3.5 h-3.5 text-[#F8E3B0]/75" />
      )}
    </button>
  );
};
