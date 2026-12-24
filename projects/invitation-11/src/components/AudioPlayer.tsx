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
        right: 'max(1rem, calc(50vw - 240px))',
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
        className="group relative w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]"
        style={{
          /* Deep burgundy base — matches the invitation theme */
          background: 'linear-gradient(145deg, #5A0E1E 0%, #7A1A2E 50%, #4A0C18 100%)',
          border: '1.5px solid rgba(201,168,76,0.65)',
          boxShadow:
            '0 0 0 1px rgba(201,168,76,0.15), 0 4px 18px rgba(90,14,30,0.6), 0 0 12px rgba(201,168,76,0.20)',
        }}
      >
        {/* Gold ring glow on hover */}
        <span
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
          style={{
            boxShadow: '0 0 0 2px rgba(201,168,76,0.55), 0 0 18px rgba(201,168,76,0.35)',
          }}
        />

        {/* Speaker Icon — inline SVG in gold to match theme */}
        {isPlaying ? (
          /* Speaker ON — three gold sound waves */
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none relative z-10 group-hover:scale-105 transition-transform duration-200"
          >
            {/* Speaker body */}
            <path
              d="M11 5L6 9H3V15H6L11 19V5Z"
              fill="#C9A84C"
              stroke="#E8C96A"
              strokeWidth="0.5"
              strokeLinejoin="round"
            />
            {/* Wave 1 */}
            <path
              d="M14.5 9C15.4 9.9 16 11 16 12C16 13 15.4 14.1 14.5 15"
              stroke="#C9A84C"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Wave 2 */}
            <path
              d="M17 7C18.7 8.7 19.5 10.3 19.5 12C19.5 13.7 18.7 15.3 17 17"
              stroke="#C9A84C"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        ) : (
          /* Speaker OFF — muted with X */
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none relative z-10 group-hover:scale-105 transition-transform duration-200"
          >
            {/* Speaker body */}
            <path
              d="M11 5L6 9H3V15H6L11 19V5Z"
              fill="#C9A84C"
              stroke="#E8C96A"
              strokeWidth="0.5"
              strokeLinejoin="round"
              opacity="0.7"
            />
            {/* Mute X */}
            <line x1="15" y1="9" x2="21" y2="15" stroke="#C9A84C" strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="21" y1="9" x2="15" y2="15" stroke="#C9A84C" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        )}

        {/* Pulsing gold ring when playing */}
        {isPlaying && (
          <span
            className="absolute inset-0 rounded-full pointer-events-none animate-ping"
            style={{
              border: '1px solid rgba(201,168,76,0.40)',
              animationDuration: '2.4s',
            }}
          />
        )}
      </button>
    </div>
  );
};

export default AudioPlayer;
