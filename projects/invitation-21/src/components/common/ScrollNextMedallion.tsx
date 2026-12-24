import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { prefersReducedMotion } from '../../gsap';

interface ScrollNextMedallionProps {
  ariaLabel: string;
  onClick?: () => void;
}

/** Smooth Hero-style bottom alpha dissolve shared across consecutive full-height sections. */
export const SECTION_BOTTOM_FADE_STYLE: React.CSSProperties = {
  maskImage:
    'linear-gradient(to bottom, #000 0%, #000 91.8%, rgba(0, 0, 0, 0.78) 95.2%, rgba(0, 0, 0, 0.34) 97.6%, transparent 99.8%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, #000 0%, #000 91.8%, rgba(0, 0, 0, 0.78) 95.2%, rgba(0, 0, 0, 0.34) 97.6%, transparent 99.8%)',
};

/**
 * Floating ivory & antique-gold scroll medallion anchored along the
 * feathered lower transition of full-height invitation sections.
 */
export const ScrollNextMedallion: React.FC<ScrollNextMedallionProps> = ({
  ariaLabel,
  onClick,
}) => {
  if (!onClick) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[1.4dvh] z-30 flex justify-center">
      <motion.button
        type="button"
        onClick={onClick}
        animate={prefersReducedMotion() ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        aria-label={ariaLabel}
        className="pointer-events-auto relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#dfc088] bg-[#fdf6ea]/95 text-[#5d1224] shadow-[0_6px_20px_rgba(48,12,24,0.22)] backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89646] sm:h-11 sm:w-11"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-full border border-[#cfa45e]/55"
        />
        <ChevronDown className="relative h-4 w-4 stroke-[2.2]" />
      </motion.button>
    </div>
  );
};
