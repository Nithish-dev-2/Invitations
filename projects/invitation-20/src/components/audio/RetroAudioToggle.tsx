import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RetroAudioToggleProps {
  visible: boolean;
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Minimal 90s vinyl record disc audio Play/Pause toggle.
 * Rotates smoothly from exact center while playing and pauses cleanly in-place,
 * with a stationary crisp Play/Pause icon centered on the antique label.
 */
export const RetroAudioToggle: React.FC<RetroAudioToggleProps> = ({
  visible,
  isPlaying,
  onToggle,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.72, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.72, y: 16 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="fixed right-3 bottom-3 z-40 sm:right-5 sm:bottom-5"
        >
          <motion.button
            type="button"
            data-audio-toggle
            onClick={onToggle}
            aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
            aria-pressed={isPlaying}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="group relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4cb89] sm:h-11 sm:w-11"
          >
            {/* Outer subtle golden halo rim */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-[-1.5px] rounded-full transition-opacity duration-300 ${
                isPlaying
                  ? 'opacity-90 ring-[1.5px] ring-[#f4cb89]/75'
                  : 'opacity-55 ring-1 ring-[#f4cb89]/55'
              }`}
            />

            {/* Spinning 90s Vinyl Disc SVG */}
            <div
              data-vinyl-disc
              className="animate-vinyl-spin h-full w-full rounded-full"
              style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
            >
              <svg aria-hidden="true" viewBox="0 0 64 64" className="h-full w-full">
                <defs>
                  <radialGradient id="vinylGrooves" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#26201d" />
                    <stop offset="68%" stopColor="#120e0d" />
                    <stop offset="100%" stopColor="#090706" />
                  </radialGradient>
                </defs>

                {/* Deep black vinyl body */}
                <circle cx="32" cy="32" r="31" fill="url(#vinylGrooves)" />

                {/* Fine circular audio grooves */}
                <circle cx="32" cy="32" r="27" fill="none" stroke="#2d2622" strokeWidth="0.65" />
                <circle cx="32" cy="32" r="23.5" fill="none" stroke="#28211d" strokeWidth="0.65" />
                <circle cx="32" cy="32" r="20" fill="none" stroke="#302823" strokeWidth="0.65" />
                <circle cx="32" cy="32" r="16.5" fill="none" stroke="#28211d" strokeWidth="0.65" />

                {/* Diagonal specular groove sheen (makes rotation clearly visible) */}
                <path
                  d="M15 11 A27 27 0 0 1 28 5.5"
                  fill="none"
                  stroke="rgba(255,232,184,0.34)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M49 53 A27 27 0 0 1 36 58.5"
                  fill="none"
                  stroke="rgba(255,232,184,0.28)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {/* Antique bronze-gold 90s center record label + inner print ring */}
                <circle cx="32" cy="32" r="12.5" fill="#c78328" stroke="#f3cf83" strokeWidth="0.8" />
                <circle cx="32" cy="32" r="10.2" fill="#8f1610" opacity="0.88" />
                {/* Subtle label marker arc so spin reads even near center */}
                <path
                  d="M25.5 27.5 A8 8 0 0 1 38.5 27.5"
                  fill="none"
                  stroke="#f7dc9c"
                  strokeWidth="0.85"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>
            </div>

            {/* Stationary crisp Play / Pause emblem in center */}
            <span className="pointer-events-none absolute flex h-4 w-4 items-center justify-center rounded-full bg-[#1a1311]/75 text-[#fdf3d7] ring-1 ring-[#f4cb89]/70 backdrop-blur-[1px] sm:h-4.5 sm:w-4.5">
              {isPlaying ? (
                <svg aria-hidden="true" viewBox="0 0 12 12" className="h-2 w-2" fill="currentColor">
                  <rect x="2.2" y="1.8" width="2.5" height="8.4" rx="0.7" />
                  <rect x="7.3" y="1.8" width="2.5" height="8.4" rx="0.7" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 12 12" className="ml-[1px] h-2 w-2" fill="currentColor">
                  <path d="M2.6 1.5 L10.4 6 L2.6 10.5 Z" />
                </svg>
              )}
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
