import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DETAILS } from '../weddingDetails';
import { WhiteLilyDivider } from './SacredEmblems';

/**
 * Families & Blessings (#families)
 * Honors both families against soft sandstone-rose parchment with brushed brass accents.
 */
export const FamiliesBlessingSection: React.FC = () => {
  const reduced = useReducedMotion();

  const cardReveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: {
            duration: 0.68,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="families"
      aria-label="With the blessings of our families"
      className="relative overflow-hidden bg-gradient-to-b from-[#f4e2d5] via-[#f9eae3] to-[#fcebf0] px-5 py-11 text-center text-[#381d2a] sm:px-7"
    >
      <motion.p
        {...cardReveal(0)}
        className="font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#8f621f]"
      >
        {WEDDING_DETAILS.families.eyebrow}
      </motion.p>
      <motion.h2
        {...cardReveal(0.08)}
        className="font-display mt-2 text-[28px] font-semibold tracking-[0.02em] leading-tight text-[#4b1a2f]"
      >
        {WEDDING_DETAILS.families.heading}
      </motion.h2>

      <WhiteLilyDivider variant="gold" className="my-5" />

      <div className="mx-auto grid max-w-[360px] gap-4">
        {[WEDDING_DETAILS.families.groom, WEDDING_DETAILS.families.bride].map(
          (family, idx) => (
            <motion.div
              key={family.role}
              {...cardReveal(0.14 + idx * 0.1)}
              className="rounded-2xl border border-[#c9953c]/45 bg-[#fffaf6]/92 px-5 py-5 shadow-[0_10px_28px_rgba(75,26,47,0.06)]"
            >
              <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9b2c54]">
                {family.role}
              </p>
              <p className="mt-1.5 font-['Cormorant_Garamond',Georgia,serif] text-[24px] font-semibold leading-snug text-[#381d2a]">
                {family.names}
              </p>
              <p className="mt-0.5 text-[14px] italic text-[#7a5a52]">{family.city}</p>
            </motion.div>
          ),
        )}
      </div>

      <motion.p
        {...cardReveal(0.32)}
        className="mx-auto mt-6 max-w-[34ch] font-['Cormorant_Garamond',Georgia,serif] text-[17.5px] italic leading-relaxed text-[#5c2b3e]"
      >
        &ldquo;{WEDDING_DETAILS.families.verse}&rdquo;
      </motion.p>
    </section>
  );
};
