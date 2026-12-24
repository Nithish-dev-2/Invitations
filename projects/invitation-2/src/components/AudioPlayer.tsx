import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/invitation-2/music.mp3?v=5');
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
        .catch(err => console.log('Autoplay deferred:', err));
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
    <div className="fixed bottom-5 right-5 sm:right-[max(20px,calc(50%-220px+20px))] z-40">
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        title={isPlaying ? "Pause music" : "Play music"}
        className="relative group w-11 h-11 rounded-full bg-[#081322]/85 hover:bg-[#0B1A30] text-[#F7EEDB] backdrop-blur-md border border-[#DFBE82]/70 shadow-[0_4px_16px_rgba(0,0,0,0.6),_0_0_12px_rgba(212,175,55,0.25)] flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer hover:border-[#F3E2C7]"
      >
        {/* Subtle spinning dashed ring when playing */}
        {isPlaying && (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            className="absolute -inset-[3px] rounded-full border border-dashed border-[#DFBE82]/50 pointer-events-none"
          />
        )}

        {/* Ambient pulse glow when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full bg-[#DFBE82]/10 animate-ping pointer-events-none opacity-40" />
        )}

        {isPlaying ? (
          <Pause className="w-4 h-4 text-[#F7EEDB] fill-[#F7EEDB] transition-transform duration-200" />
        ) : (
          <Play className="w-4 h-4 text-[#DFBE82] fill-[#DFBE82] ml-0.5 transition-transform duration-200 group-hover:scale-110" />
        )}
      </button>
    </div>
  );
};
