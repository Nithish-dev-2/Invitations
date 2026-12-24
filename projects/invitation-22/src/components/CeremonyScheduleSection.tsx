import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';
import { CoastalDivider } from './CoastalDivider';

/**
 * Ceremony Schedule, Venue Links, and Sunrise Silks Attire Palette.
 */
export const CeremonyScheduleSection: React.FC = () => {
  const reduced = useReducedMotion();

  const cardMotion = (index: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.65,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="ceremonies"
      aria-label="Wedding ceremonies and coastal venues"
      className="relative bg-gradient-to-b from-[#fcf5ee] via-[#f9ede2] to-[#f6e3d3] px-5 py-10 sm:px-7"
    >
      <div className="mx-auto text-center">
        <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1d6b73]">
          Auspicious Schedule
        </p>
        <h2 className="shore-heading-display mt-2 text-[26px] tracking-[0.05em] text-[#292036]">
          Celebrations by the Shore
        </h2>
        <CoastalDivider className="mt-4 mb-7" />

        <div className="space-y-5">
          {WEDDING_DETAILS.ceremonies.map((event, idx) => (
            <motion.article
              key={event.id}
              {...cardMotion(idx)}
              className="relative rounded-[24px] border border-[#d3a359]/50 bg-[#fffaf5]/95 p-6 text-left shadow-[0_12px_34px_rgba(41,32,54,0.07)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8a5d24]">
                    {event.eyebrow}
                  </p>
                  <h3 className="mt-1 font-['Cormorant_Garamond',Georgia,serif] text-[25px] font-semibold leading-tight text-[#292036]">
                    {event.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-[#ffe7a6] to-[#d3a359] ring-4 ring-[#f7e1d1]"
                />
              </div>

              <div className="mt-4 space-y-2.5 border-t border-[#d3a359]/25 pt-4 text-[15px] text-[#3f2e2b]">
                <p className="flex items-center gap-2.5 font-semibold text-[#292036]">
                  <Clock className="h-4 w-4 shrink-0 text-[#1d6b73]" aria-hidden="true" />
                  <span>
                    <time dateTime={event.dateISO}>{event.dateLabel}</time> · {event.timeRange}
                  </span>
                </p>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c95f49]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#292036]">{event.venueName}</p>
                    <p className="text-[14px] text-[#5e4b45]">{event.venueAddress}</p>
                  </div>
                </div>
                <p className="rounded-xl bg-[#f8ebe0]/75 px-3 py-2 text-[13.5px] italic text-[#5e4635]">
                  Attire note: {event.dressNote}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#d3a359] bg-gradient-to-b from-[#ffe7a6] via-[#e4b565] to-[#d9a355] px-4 py-2 text-[13.5px] font-semibold text-[#352113] transition hover:brightness-[1.03] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#39345c]"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Directions</span>
                </a>
                <a
                  href={event.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#1d6b73]/40 bg-[#f0f7f7] px-4 py-2 text-[13.5px] font-semibold text-[#1d6b73] transition hover:bg-[#e3f0f1] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#39345c]"
                >
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add to Calendar</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Coastal Attire & Palette */}
        <motion.div
          {...cardMotion(2)}
          className="mt-7 rounded-[24px] border border-[#d3a359]/45 bg-[#fcf5ee]/90 px-5 py-6 text-center shadow-[0_10px_28px_rgba(41,32,54,0.06)]"
        >
          <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8a5d24]">
            {WEDDING_DETAILS.attire.eyebrow}
          </p>
          <h3 className="shore-heading-display mt-1.5 text-[21px] text-[#292036]">
            {WEDDING_DETAILS.attire.title}
          </h3>
          <p className="mx-auto mt-2 max-w-[34ch] text-[15px] leading-relaxed text-[#544038]">
            {WEDDING_DETAILS.attire.description}
          </p>

          <div
            className="mt-5 flex flex-wrap items-start justify-center gap-3.5"
            aria-label="Recommended coastal wedding colors"
          >
            {WEDDING_DETAILS.attire.swatches.map((swatch) => (
              <div key={swatch.name} className="flex w-[58px] flex-col items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-9 w-9 rounded-full border border-[#352113]/15 shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="text-[11px] font-medium leading-tight text-[#544038]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
