import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying, onToggle }) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 pointer-events-auto select-none">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute music' : 'Play music'}
        className="group relative flex items-center justify-center px-3.5 py-1.5 rounded-full border border-white/50 bg-[#0C0B0A]/75 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.8)] hover:border-white hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
      >
        {/* Exactly one clean, neat icon */}
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-white transition-transform group-hover:scale-110" />
        ) : (
          <VolumeX className="w-4 h-4 text-white/70 transition-transform group-hover:scale-110" />
        )}
      </button>
    </div>
  );
};

export default AudioPlayer;
