import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';

/**
 * Venue Boat Shuttle Arrival Guide & Lakeside Attire Color Palette (#venue)
 */
export const VenueAttireSection: React.FC = () => {
  const reduced = useReducedMotion();

  const cardMotion = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: {
            duration: 0.65,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="venue"
      aria-label="Venue arrival and color palette"
      className="relative bg-gradient-to-b from-[#f4e0d8] via-[#f8ece7] to-[#faf3ec] px-5 pt-2 pb-11 text-center text-[#381d2a] sm:px-7"
    >
      <div className="mx-auto max-w-[360px] space-y-5">
        <motion.div
          {...cardMotion(0)}
          className="rounded-[24px] border border-[#253159]/20 bg-[#fffaf5]/95 p-5 shadow-[0_10px_28px_rgba(35,49,90,0.06)]"
        >
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2fa] text-[#253159]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8f621f]">
            {WEDDING_DETAILS.venue.eyebrow}
          </p>
          <h3 className="font-display mt-1 text-[21px] font-semibold tracking-[0.02em] text-[#253159]">
            {WEDDING_DETAILS.venue.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#523943]">
            {WEDDING_DETAILS.venue.jettyNote}
          </p>
        </motion.div>

        <motion.div
          {...cardMotion(0.1)}
          className="rounded-[24px] border border-[#c9953c]/45 bg-[#fffbf7]/95 px-5 py-6 shadow-[0_10px_28px_rgba(75,26,47,0.06)]"
        >
          <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9b2c54]">
            Dress Code Palette
          </p>
          <h3 className="font-display mt-1 text-[21px] font-semibold tracking-[0.02em] text-[#253159]">
            {WEDDING_DETAILS.venue.dressTitle}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#523943]">
            {WEDDING_DETAILS.venue.dressNote}
          </p>

          <div
            className="mt-5 flex flex-wrap justify-center gap-3.5"
            aria-label="Wedding palette swatches"
          >
            {WEDDING_DETAILS.venue.swatches.map((sw) => (
              <div key={sw.name} className="flex w-[56px] flex-col items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-9 w-9 rounded-full border border-[#381d2a]/15 shadow-sm"
                  style={{ backgroundColor: sw.hex }}
                />
                <span className="text-[11px] font-medium leading-tight text-[#523943]">
                  {sw.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
