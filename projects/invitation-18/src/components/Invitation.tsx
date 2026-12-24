import React from 'react';
import { motion } from 'framer-motion';
import { COUPLE, FAMILIES, ITINERARY, VENUES, WEDDING_DATE, type Venue } from '../weddingDetails';
import { cinematic, sequence } from '../motion';

/*
  The formal e-invitation, written on aged champagne parchment with a burgundy drape and blossoms
  in the corners and a faint sketch of the basilica's dome. One screen tall; the artwork
  (941 × 1672) is shown whole in a centred column, never stretched, with a blurred copy filling the
  sides on wide screens. The wording sits in the open paper: the parents, the couple, the date,
  then the ceremony and reception side by side.
*/

const BACKGROUND = '/invitation-18/Assests/cc/invitation-dome-parchment.webp';
const glow = '[text-shadow:0_0_10px_rgba(250,240,222,.8)]';

const day = new Date(`${WEDDING_DATE}T12:00:00`);
const weekday = day.toLocaleDateString('en-GB', { weekday: 'long' });
const monthName = day.toLocaleDateString('en-GB', { month: 'long' });
const dayNum = day.getDate();
const yearNum = day.getFullYear();

const weddingDay = ITINERARY.find((d) => d.date === WEDDING_DATE);
const timeOf = (title: string) => weddingDay?.events.find((e) => e.title === title)?.time ?? null;

const Line: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <motion.p variants={cinematic} className={`${glow} ${className}`}>
    {children}
  </motion.p>
);

const PLAQUE = '/invitation-18/Assests/cc/venue-plaque.webp';
const onWine = '[text-shadow:0_1px_2px_rgba(30,4,8,.6)]';

/** One event on a burgundy velvet plaque with a gold rim and leaves. */
const Event: React.FC<{ venue: Venue; time: string | null }> = ({ venue, time }) => (
  <motion.div variants={cinematic} className="relative aspect-[1200/415] w-[min(40svh,82vw)] drop-shadow-[0_8px_14px_rgba(74,11,24,0.25)]">
    <img src={PLAQUE} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full" />
    <div className={`absolute inset-x-[13%] inset-y-[17%] flex flex-col items-center justify-center text-center ${onWine}`}>
      <p className="font-label text-[min(1.05svh,2.3vw)] font-semibold uppercase tracking-[0.26em] text-gold-light">{venue.kind}</p>
      <p className="mt-[0.5svh] whitespace-nowrap font-serif text-[min(2.05svh,4.1vw)] font-bold leading-tight text-ivory">{venue.name}</p>
      <p className="mt-[0.3svh] font-serif text-[min(1.65svh,3.4vw)] italic text-[#f0dcb4]">
        {venue.city} &middot; {time ?? 'Time to be announced'}
      </p>
    </div>
  </motion.div>
);

export const Invitation: React.FC = () => (
  <section id="invitation" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-ivory-deep">
    <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />

    <div className="relative h-[100svh] w-[56.3svh] shrink-0 overflow-hidden">
      <img
        src={BACKGROUND}
        alt="Warm parchment beneath an engraved basilica dome, with wine satin drapes and gold-leaf lilies in the corners"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-fill"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={sequence(0.09, 0.1)}
        className="absolute inset-x-[max(9%,calc(28.15svh_-_42vw))] bottom-[10%] top-[16%] flex flex-col items-center justify-center text-center"
      >
        <Line className="kicker text-[min(1.25svh,2.7vw)] font-semibold text-[#7a5420]">By the grace of God</Line>
        <motion.span variants={cinematic} aria-hidden="true" className="mt-[1.1svh] flex items-center gap-[0.8svh]">
          <span className="h-px w-[5svh] bg-gradient-to-r from-transparent to-gold-deep" />
          <span className="h-[0.55svh] w-[0.55svh] rotate-45 bg-gold-deep" />
          <span className="h-px w-[5svh] bg-gradient-to-l from-transparent to-gold-deep" />
        </motion.span>

        <Line className="mt-[2svh] text-balance font-serif text-[min(2.05svh,4.2vw)] font-semibold leading-snug text-ink">{FAMILIES.groom.parents}</Line>
        <Line className="font-serif text-[min(2.05svh,4.2vw)] italic leading-snug text-gold-deep">and</Line>
        <Line className="text-balance font-serif text-[min(2.05svh,4.2vw)] font-semibold leading-snug text-ink">{FAMILIES.bride.parents}</Line>

        <Line className="mt-[1.8svh] max-w-[min(36svh,76vw)] text-balance font-serif text-[min(2.05svh,4.2vw)] font-medium italic leading-snug text-ink/90">
          request the honour of your presence at the Holy Matrimony of their beloved children
        </Line>

        <motion.h2 variants={cinematic} className={`mt-[2svh] whitespace-nowrap font-aurora text-[min(3.4svh,7vw)] leading-none tracking-[0.04em] text-wine ${glow}`}>
          {COUPLE.groom.name}
          <span className="mx-[0.3em] text-[0.78em] text-gold">&amp;</span>
          {COUPLE.bride.name}
        </motion.h2>
        <motion.span variants={cinematic} aria-hidden="true" className="mt-[1.2svh] flex items-center gap-[0.8svh]">
          <span className="h-px w-[7svh] bg-gradient-to-r from-transparent to-gold" />
          <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-gold" />
          <span className="h-[0.7svh] w-[0.7svh] rotate-45 border border-gold" />
          <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-gold" />
          <span className="h-px w-[7svh] bg-gradient-to-l from-transparent to-gold" />
        </motion.span>

        {/* The date, set like a classic invitation */}
        <motion.div variants={cinematic} className={`mt-[1.8svh] flex flex-col items-center ${glow}`}>
          <p className="kicker text-[min(1.2svh,2.6vw)] font-semibold text-[#7a5420]">{monthName}</p>
          <div className="mt-[0.8svh] flex items-center gap-[min(1.6svh,3.2vw)]">
            <span className="w-[min(10svh,21vw)] border-y border-gold/70 py-[0.5svh] text-center font-label text-[min(1.15svh,2.5vw)] font-semibold uppercase tracking-[0.22em] text-wine">
              {weekday}
            </span>
            <span className="font-heading text-[min(4.2svh,8.6vw)] leading-none text-wine">{dayNum}</span>
            <span className="w-[min(10svh,21vw)] border-y border-gold/70 py-[0.5svh] text-center font-label text-[min(1.15svh,2.5vw)] font-semibold tracking-[0.3em] text-wine">
              {yearNum}
            </span>
          </div>
        </motion.div>

        {/* Ceremony and reception: two velvet plaques, one below the other */}
        <div className="mt-[2.2svh] flex w-full flex-col items-center gap-[1svh]">
          <Event venue={VENUES.wedding} time={timeOf('Holy Matrimony')} />
          <Event venue={VENUES.reception} time={timeOf('Reception')} />
        </div>

        <Line className="mt-[2.2svh] max-w-[min(34svh,74vw)] text-balance font-serif text-[min(2.05svh,4.2vw)] font-medium italic leading-snug text-ink/85">
          Your presence and prayers will make our day complete.
        </Line>
      </motion.div>
    </div>
  </section>
);
