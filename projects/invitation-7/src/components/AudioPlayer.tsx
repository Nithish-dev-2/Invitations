import React, { useState, useEffect } from 'react';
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
    <div
      className="fixed z-[990] select-none"
      style={{
        bottom: 'max(1.25rem, calc(env(safe-area-inset-bottom, 0px) + 1rem))',
        right: 'max(calc((100vw - var(--app-w)) / 2 + 1rem), calc(env(safe-area-inset-right, 0px) + 1rem))',
      }}
    >
      {/* Minimal Theme-Integrated Floating Audio Toggle */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
        className="group relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#fdfbf7]/85 hover:bg-white active:scale-95 border border-[#cfa856]/45 hover:border-[#8a5f0f]/80 shadow-[0_4px_16px_rgba(13,34,64,0.12)] backdrop-blur-md transition-all duration-300 cursor-pointer text-[#8a5f0f] hover:text-[#0d2240]"
      >
        {isPlaying ? (
          /* Playing state: subtle animated soundwave bars */
          <div className="flex items-center justify-center gap-[2.5px] h-3.5" aria-hidden="true">
            <span className="w-[2px] h-2.5 bg-current rounded-full animate-[pulse_1s_ease-in-out_infinite]" />
            <span className="w-[2px] h-3.5 bg-current rounded-full animate-[pulse_1.3s_ease-in-out_infinite_0.2s]" />
            <span className="w-[2px] h-2 bg-current rounded-full animate-[pulse_0.9s_ease-in-out_infinite_0.4s]" />
          </div>
        ) : (
          /* Muted state: minimalist muted speaker in refined wedding gold */
          <div className="relative w-4 h-4 flex items-center justify-center text-current" aria-hidden="true">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.15" />
              <line x1="22" y1="9" x2="16" y2="15" strokeWidth="2" />
              <line x1="16" y1="9" x2="22" y2="15" strokeWidth="2" />
            </svg>
          </div>
        )}
      </button>
    </div>
  );
};

export default AudioPlayer;
