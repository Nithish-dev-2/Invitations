import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';
import { WhiteLilyDivider } from './SacredEmblems';

/**
 * Royal Celebration Schedule (#ceremonies)
 * Mehendi, Jagmandir Island Sangeet, and Sunset Pheras by Lake Pichola.
 */
export const CeremoniesSection: React.FC = () => {
  const reduced = useReducedMotion();

  const cardMotion = (idx: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.65,
            delay: idx * 0.08,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="ceremonies"
      aria-label="Royal wedding itinerary"
      className="relative bg-gradient-to-b from-[#faf3ec] via-[#f7eae1] to-[#f4e0d8] px-5 py-11 text-center text-[#381d2a] sm:px-7"
    >
      <p className="font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#9b2c54]">
        The Celebrations
      </p>
      <h2 className="font-display mt-2 text-[27px] font-semibold tracking-[0.02em] leading-tight text-[#253159]">
        Events by the Lake
      </h2>
      <WhiteLilyDivider variant="gold" className="my-5" />

      <div className="mx-auto max-w-[360px] space-y-5 text-left">
        {WEDDING_DETAILS.ceremonies.map((ev, idx) => (
          <motion.article
            key={ev.id}
            {...cardMotion(idx)}
            className="rounded-[24px] border border-[#c9953c]/45 bg-[#fffbf7]/95 p-5 shadow-[0_12px_32px_rgba(35,49,90,0.07)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8f621f]">
                  {ev.eyebrow}
                </p>
                <h3 className="mt-1 font-['Cormorant_Garamond',Georgia,serif] text-[24px] font-semibold leading-tight text-[#253159]">
                  {ev.title}
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-[#ff9fc0] to-[#d84b7d] ring-4 ring-[#fdebf0]"
              />
            </div>

            <div className="mt-3.5 space-y-2 border-t border-[#c9953c]/25 pt-3.5 text-[15px] text-[#452b36]">
              <p className="flex items-center gap-2 font-semibold text-[#253159]">
                <Clock className="h-4 w-4 shrink-0 text-[#8f621f]" aria-hidden="true" />
                <span>
                  <time dateTime={ev.dateISO}>{ev.dateLabel}</time> · {ev.timeRange}
                </span>
              </p>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d84b7d]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#253159]">{ev.venueName}</p>
                  <p className="text-[13.5px] text-[#6d4f58]">{ev.venueAddress}</p>
                </div>
              </div>
              <p className="rounded-xl bg-[#fdf1f5] px-3 py-2 text-[13.5px] italic text-[#6d3448]">
                Attire: {ev.attireNote}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={ev.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#d4a34c] bg-gradient-to-b from-[#ffe7a6] via-[#e4b565] to-[#d59d43] px-3.5 py-2 text-[13px] font-semibold text-[#2e1c0a] transition hover:brightness-[1.03] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#253159]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Directions</span>
              </a>
              <a
                href={ev.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#253159]/30 bg-[#f1f4fa] px-3.5 py-2 text-[13px] font-semibold text-[#253159] transition hover:bg-[#e5ebf6] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#253159]"
              >
                <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Calendar</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
