import React from 'react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying, onToggle }) => {
  return (
    <div
      className="fixed z-[990] select-none pointer-events-auto"
      style={{
        bottom: 'max(1.25rem, calc(env(safe-area-inset-bottom, 0px) + 1rem))',
        right: 'max(1rem, calc(50vw - 235px))',
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause background music' : 'Play background music'}
        className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-[#FAF7F2]/90 hover:bg-[#FFFDF9] active:scale-95 border border-[#B68B49]/45 hover:border-[#8C6538] shadow-[0_4px_16px_rgba(110,80,35,0.14)] backdrop-blur-md transition-all duration-300 cursor-pointer"
      >
        <img
          src={isPlaying ? '/invitation-10/assets/date-reveal/speaker-on.svg' : '/invitation-10/assets/date-reveal/speaker-off.svg'}
          alt=""
          aria-hidden="true"
          className="w-5 h-5 pointer-events-none transition-transform duration-200 group-hover:scale-105"
        />
      </button>
    </div>
  );
};

export default AudioPlayer;
