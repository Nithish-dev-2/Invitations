import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioManager } from '../utils/audioManager';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = audioManager.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return unsubscribe;
  }, []);

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioManager.toggle();
  };

  return (
    <div className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-[1100] select-none">
      {/* Ultra-Minimal Discreet Floating Audio Button (Matches Opening Page Navy & Gold Palette) */}
      <button
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Mute Inkem Inkem Kaavale' : 'Play Inkem Inkem Kaavale'}
        title={isPlaying ? 'Pause music' : 'Play music'}
        className="group relative w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full flex items-center justify-center bg-[#0B1524]/85 border border-[#C5A059]/75 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.7)] hover:border-[#E5C378] hover:bg-[#0E1F35] active:scale-90 transition-all duration-300 cursor-pointer"
      >
        {/* Subtle breathing golden aura when playing */}
        {isPlaying && (
          <span className="absolute -inset-0.5 rounded-full border border-[#D4AF37]/40 animate-ping pointer-events-none opacity-50" />
        )}

        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-[#F3E7D3] group-hover:text-[#FFF7EC] transition-colors" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#A3907C] group-hover:text-[#CBB998] transition-colors" />
        )}
      </button>
    </div>
  );
};
