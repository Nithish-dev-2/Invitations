import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';
import { WhiteLilyDivider } from './SacredEmblems';

/**
 * Welcome & Couple Reveal (#welcome)
 * Flows seamlessly from the sunlit marble terrace of #hero into an arched sanctuary card.
 */
export const PalaceWelcomeSection: React.FC = () => {
  const reduced = useReducedMotion();

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: {
            duration: 0.72,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="welcome"
      aria-label="Couple welcome and sacred blessing"
      className="relative overflow-hidden bg-gradient-to-b from-[#faf3ec] via-[#f7ebdf] to-[#f4e2d5] px-5 pt-11 pb-12 text-center text-[#381d2a] sm:px-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto max-w-[360px] rounded-t-[180px] rounded-b-[28px] border border-[#c9953c]/40 bg-gradient-to-b from-[#fffbf7]/92 via-[#fdf5ed]/90 to-[#fae9dc]/85 px-6 pt-10 pb-8 shadow-[0_14px_42px_rgba(40,26,48,0.06)]"
      >
        <motion.div
          {...reveal(0)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d84b7d]/30 bg-[#fdebf0]/80 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9b2c54]"
        >
          <MapPin className="h-3 w-3 text-[#d84b7d]" aria-hidden="true" />
          <span>{WEDDING_DETAILS.welcome.eyebrow}</span>
        </motion.div>

        {/* Monogram Crest */}
        <motion.div
          {...reveal(0.08)}
          className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#c9953c]/70 bg-gradient-to-b from-[#fff5dd] via-[#f4db9f] to-[#e0b865] shadow-[0_6px_18px_rgba(143,98,31,0.18)]"
        >
          <span className="whitespace-nowrap font-['Cormorant_Garamond',Georgia,serif] text-[17px] font-semibold tracking-[0.06em] text-[#4a2b10]">
            {WEDDING_DETAILS.couple.monogram}
          </span>
        </motion.div>

        <motion.h2
          {...reveal(0.16)}
          className="mt-4 font-['Rosemartin','Playfair_Display',Georgia,serif] text-[46px] font-normal leading-[1.02] text-[#253159]"
        >
          {WEDDING_DETAILS.couple.displayPair}
        </motion.h2>

        <motion.p
          {...reveal(0.22)}
          className="mt-1.5 font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8f621f]"
        >
          {WEDDING_DETAILS.welcome.heading}
        </motion.p>

        <WhiteLilyDivider variant="gold" className="my-5" />

        <div className="space-y-3.5 text-[16.5px] leading-[1.58] text-[#4a2e38]">
          {WEDDING_DETAILS.welcome.paragraphs.map((line, i) => (
            <motion.p key={i} {...reveal(0.28 + i * 0.1)} className="m-0">
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          {...reveal(0.42)}
          className="mt-5 rounded-xl border border-[#c9953c]/25 bg-[#fff8ef]/80 px-4 py-2.5 text-[14.5px] italic leading-relaxed text-[#6b3c4b]"
        >
          {WEDDING_DETAILS.welcome.scriptureQuote}
        </motion.p>

        <motion.p
          {...reveal(0.5)}
          className="mt-5 font-['Cormorant_Garamond',Georgia,serif] text-[19.5px] font-semibold italic text-[#9b2c54]"
        >
          {WEDDING_DETAILS.welcome.signOff}
        </motion.p>
      </div>
    </section>
  );
};
