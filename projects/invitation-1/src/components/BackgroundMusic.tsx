import React, { useState, useEffect, useRef } from 'react';
import { VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BackgroundMusicProps {
  autoPlayTrigger?: boolean;
  showControl?: boolean;
}

export const BackgroundMusic: React.FC<BackgroundMusicProps> = ({
  autoPlayTrigger,
  showControl = true,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/invitation-1/music.mp3?v=2');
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
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log('Autoplay deferred until user interaction:', err));
    }
  }, [autoPlayTrigger]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log('Play error:', err));
    }
  };

  return (
    <AnimatePresence>
      {showControl && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 right-4 z-50 pointer-events-auto"
        >
          <button
            onClick={toggleMusic}
            aria-label={isPlaying ? "Mute music" : "Play music"}
            title={isPlaying ? "Mute background music" : "Play background music"}
            className="w-8 h-8 rounded-full bg-[#FAF7F2]/90 hover:bg-[#FAF7F2] backdrop-blur-md border border-[#D4AF37]/50 shadow-[0_2px_8px_rgba(0,0,0,0.12)] flex items-center justify-center text-[#7A5C22] hover:text-[#4A3710] transition-all duration-200 active:scale-90"
          >
            {isPlaying ? (
              <div className="flex items-end justify-center gap-[2.5px] h-3 w-3 pb-0.5">
                <motion.span
                  animate={{ height: ['25%', '95%', '35%'] }}
                  transition={{ repeat: Infinity, duration: 0.75, ease: 'easeInOut' }}
                  className="w-[1.5px] bg-[#8F6B2A] rounded-full"
                />
                <motion.span
                  animate={{ height: ['80%', '30%', '90%', '40%'] }}
                  transition={{ repeat: Infinity, duration: 0.85, ease: 'easeInOut', delay: 0.15 }}
                  className="w-[1.5px] bg-[#8F6B2A] rounded-full"
                />
                <motion.span
                  animate={{ height: ['35%', '95%', '25%'] }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut', delay: 0.3 }}
                  className="w-[1.5px] bg-[#8F6B2A] rounded-full"
                />
              </div>
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#9A8A7A]" />
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

