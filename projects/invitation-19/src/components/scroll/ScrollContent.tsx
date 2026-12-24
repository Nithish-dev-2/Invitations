/**
 * ScrollContent.tsx
 * Concise, airy wedding message inside the opened royal scroll matching
 * the minimal layout requested with comfortably larger, legible text sizes.
 * Pure opacity + subtle vertical entrance via Framer Motion (no text scaling).
 */
import React from 'react';
import { motion } from 'framer-motion';

interface ScrollContentProps {
  visible: boolean;
  reducedMotion?: boolean;
}

export const ScrollContent: React.FC<ScrollContentProps> = ({
  visible,
  reducedMotion = false,
}) => {
  const ease = [0.22, 1, 0.36, 1] as const;
  const dur = reducedMotion ? 0.22 : 0.5;
  const yOffset = reducedMotion ? 0 : 8;

  return (
    <div
      aria-hidden={!visible}
      className="flex flex-col items-center text-center"
    >
      {/* Single-line Uppercase Heading */}
      <motion.p
        initial={{ opacity: 0, y: yOffset }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
        transition={{ duration: dur, delay: reducedMotion ? 0 : 0.04, ease }}
        className="whitespace-nowrap font-['Cinzel',serif] text-[clamp(9.2px,2.5vw,12px)] font-semibold uppercase tracking-[0.11em] text-[#591C16] sm:tracking-[0.15em]"
      >
        TO OUR DEAREST FAMILY &amp; FRIENDS
      </motion.p>

      {/* Tapered Gold Line & Diamond Centerpiece */}
      <div aria-hidden="true" className="my-3 flex w-[60%] max-w-[190px] items-center justify-center gap-2.5">
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.42, delay: reducedMotion ? 0 : 0.14, ease }}
          style={{ transformOrigin: 'right center' }}
          className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#A96B20]"
        />
        <motion.span
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.28, delay: reducedMotion ? 0 : 0.22 }}
          className="h-1.5 w-1.5 rotate-45 bg-[#A96B20]"
        />
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.42, delay: reducedMotion ? 0 : 0.14, ease }}
          style={{ transformOrigin: 'left center' }}
          className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#A96B20]"
        />
      </div>

      {/* Larger Balanced Poetic Invitation Message (text-balance prevents awkward orphan breaks) */}
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
        transition={{ duration: dur, delay: reducedMotion ? 0 : 0.26, ease }}
        className="max-w-[260px] space-y-2.5 font-['Cormorant_Garamond',serif] text-[clamp(14.5px,3.95vw,17.5px)] font-medium italic leading-[1.45] text-[#482514] sm:max-w-[295px]"
      >
        <p className="text-balance">
          Some moments become memories because of the people who share them.
        </p>
        <p className="text-balance">
          As we begin this new chapter, your presence would make our celebration complete.
        </p>
      </motion.div>

      {/* Couple Signature */}
      <motion.p
        initial={{ opacity: 0, y: yOffset }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
        transition={{ duration: dur, delay: reducedMotion ? 0 : 0.46, ease }}
        className="mt-4 whitespace-nowrap font-['Cormorant_Garamond',serif] text-[clamp(14px,3.8vw,17.5px)] font-semibold tracking-[0.05em] text-[#780D16]"
      >
        Harikumar &amp; Dr. Muvileswari
      </motion.p>
    </div>
  );
};
