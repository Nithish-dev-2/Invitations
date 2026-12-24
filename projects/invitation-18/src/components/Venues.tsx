import React from 'react';
import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { VENUES, mapEmbed, mapLink, type Venue } from '../weddingDetails';
import { cinematic, sequence } from '../motion';

/*
  The big day: both venues on champagne satin between burgundy drapes, with a strand of pearls and
  a pearl bow above and a burgundy rose below. One screen tall; the artwork (887 × 1774, 1 : 2) is
  shown whole in a centred column, never stretched, with a blurred copy filling the sides on wide
  screens. Each venue has its name, a live Google map and a directions button.
*/

const BACKGROUND = '/invitation-18/Assests/cc/venues-satin-drapes.webp';

const VenueBlock: React.FC<{ venue: Venue }> = ({ venue }) => (
  <motion.article variants={sequence(0.08, 0)} className="flex w-full flex-col items-center text-center">
    <motion.p variants={cinematic} className="mr-[-0.3em] font-label text-[min(1.1svh,2.4vw)] font-semibold uppercase tracking-[0.3em] text-[#7a5420]">
      {venue.kind}
    </motion.p>
    <motion.h3 variants={cinematic} className="mt-[0.6svh] font-heading text-[min(2.5svh,5.2vw)] leading-tight text-wine">
      {venue.name}
    </motion.h3>
    <motion.p variants={cinematic} className="font-serif text-[min(1.8svh,3.8vw)] italic text-ink/80">{venue.city}</motion.p>
    <motion.div variants={cinematic} className="mt-[1.2svh] w-full rounded-[1.2svh] border border-gold/70 bg-[#fffaf1]/80 p-[0.5svh] shadow-[0_10px_24px_rgba(74,11,24,0.22)]">
      <iframe
        title={`Map of ${venue.name}`}
        src={mapEmbed(venue)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[13svh] w-full rounded-[0.8svh] border-0 [filter:sepia(.22)_saturate(.9)]"
      />
    </motion.div>
    <motion.a
      variants={cinematic}
      href={mapLink(venue)}
      target="_blank"
      rel="noopener noreferrer"
      className="relative mt-[1.4svh] inline-flex items-center gap-[0.8svh] overflow-hidden rounded-full border border-[#fff0c8]/60 px-[2.4svh] py-[0.9svh] font-display text-[min(1.05svh,2.3vw)] font-bold uppercase tracking-[0.24em] text-ivory shadow-[0_6px_16px_rgba(74,11,24,0.3)]"
      style={{ background: 'linear-gradient(180deg, #8a1f33 0%, #6b1426 55%, #4a0b18 100%)' }}
    >
      <Navigation className="h-[1.3svh] w-[1.3svh] text-gold-light" strokeWidth={1.8} />
      Get directions
      <span aria-hidden="true" className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    </motion.a>
  </motion.article>
);

export const Venues: React.FC = () => (
  <section id="venues" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-[#e9d6b4]">
    <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />

    <div className="relative h-[100svh] w-[50svh] shrink-0 overflow-hidden">
      <img
        src={BACKGROUND}
        alt="Champagne satin framed by burgundy drapes, with a strand of pearls, a pearl bow and a burgundy rose"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-fill"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={sequence(0.12, 0.05)}
        className="absolute bottom-[9%] left-1/2 top-[8%] flex w-[min(30svh,68vw)] -translate-x-1/2 flex-col items-center justify-center gap-[3svh]"
      >
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <motion.p variants={cinematic} className="mr-[-0.34em] font-label text-[min(1.1svh,2.4vw)] font-semibold uppercase tracking-[0.34em] text-[#7a5420]">
            Venues &amp; directions
          </motion.p>
          <motion.h2 variants={cinematic} className="mt-[0.8svh] font-heading text-[min(4.2svh,8.8vw)] leading-tight text-wine">
            The Big Day
          </motion.h2>
          <motion.span variants={cinematic} aria-hidden="true" className="mt-[0.6svh] flex items-center gap-[0.7svh]">
            <span className="h-px w-[4svh] bg-gradient-to-r from-transparent to-gold-deep" />
            <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-wine" />
            <span className="h-px w-[4svh] bg-gradient-to-l from-transparent to-gold-deep" />
          </motion.span>
        </div>

        <VenueBlock venue={VENUES.wedding} />
        <VenueBlock venue={VENUES.reception} />
      </motion.div>
    </div>
  </section>
);
