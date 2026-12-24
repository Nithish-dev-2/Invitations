import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface GalleryNavigationProps {
  totalCount: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectDot?: (index: number) => void;
  disabled?: boolean;
}

/**
 * Minimal burgundy chevrons flanking interactive dot pagination pills,
 * matching the bottom controls of the pastel garden story layout.
 */
export const GalleryNavigation: React.FC<GalleryNavigationProps> = ({
  totalCount,
  activeIndex,
  onPrev,
  onNext,
  onSelectDot,
  disabled = false,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <nav
      aria-label="Story navigation"
      className="relative z-[22] flex items-center justify-center gap-3 select-none"
    >
      <motion.button
        type="button"
        onClick={onPrev}
        disabled={disabled}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
        aria-label="Previous story"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[#6e0f28] transition-opacity hover:opacity-70 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e0f28]"
      >
        <svg width="13" height="20" viewBox="0 0 14 22" fill="none" aria-hidden="true">
          <path
            d="M11 3L3.5 11L11 19"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.button>

      {/* Interactive pagination indicator dots */}
      <div className="flex items-center justify-center gap-2.5" role="tablist" aria-label="Choose story">
        {Array.from({ length: totalCount }, (_, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Story ${index + 1} of ${totalCount}`}
              disabled={disabled}
              onClick={() => onSelectDot?.(index)}
              className={`h-2 cursor-pointer rounded-full border-0 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6e0f28] focus-visible:ring-offset-2 ${
                isActive
                  ? 'w-2.5 scale-110 bg-[#7a122e] shadow-[0_1px_4px_rgba(110,15,40,0.35)]'
                  : 'w-2 bg-[#d7b6b5] hover:bg-[#c29797]'
              }`}
            />
          );
        })}
      </div>

      <motion.button
        type="button"
        onClick={onNext}
        disabled={disabled}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
        aria-label="Next story"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[#6e0f28] transition-opacity hover:opacity-70 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e0f28]"
      >
        <svg width="13" height="20" viewBox="0 0 14 22" fill="none" aria-hidden="true">
          <path
            d="M3 3L10.5 11L3 19"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.button>
    </nav>
  );
};

export default GalleryNavigation;
