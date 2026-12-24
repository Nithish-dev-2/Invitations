import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { CLOSING, COUPLE, WEDDING_DATE } from '../weddingDetails';
import { cinematic, sequence } from '../motion';


/*
  Thank you: the couple beside an old street lamp hung with red blossoms, before a sunlit stone
  church. One screen tall; the portrait (887 × 1774, 1 : 2) is shown whole in a centred column,
  never stretched, with a blurred copy filling the sides on wide screens. A soft wine shade rises
  over the cobblestones only, carrying a few words of thanks; small gold hearts drift upwards.
*/

const shortDate = new Date(`${WEDDING_DATE}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, ' · ');

const Drift: React.FC = () => {
  const bits = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${(i * 61) % 100}%`,
        size: 8 + ((i * 7) % 9),
        delay: (i * 0.73) % 7,
        duration: 9 + ((i * 3) % 6),
        heart: i % 3 !== 0,
      })),
    [],
  );
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 text-gold-light"
          style={{ left: b.left }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-105svh', opacity: [0, 0.85, 0.85, 0], x: [0, 12, -10, 6] }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: 'linear' }}
        >
          {b.heart ? (
            <Heart style={{ width: b.size, height: b.size }} className="fill-current" strokeWidth={0} />
          ) : (
            <span className="block rotate-45 bg-current" style={{ width: b.size * 0.5, height: b.size * 0.5 }} />
          )}
        </motion.span>
      ))}
    </div>
  );
};

const PORTRAIT = '/invitation-18/Assests/cc/thankyou-lamp-portrait.webp';

export const Closing: React.FC = () => (
  <section id="thank-you" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-burgundy-deep text-center">
    <img src={PORTRAIT} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl brightness-75" />

    <div className="relative flex h-[100svh] w-[50svh] shrink-0 flex-col items-center justify-end overflow-hidden">
      <motion.img
        src={PORTRAIT}
        alt="Clint and Cynthy standing together beside an old street lamp hung with red blossoms, before a sunlit stone church"
        loading="lazy"
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 6, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-fill"
      />
      {/* Soft wine shade over the foot of the picture only, so their faces stay clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
        style={{ background: 'linear-gradient(180deg, rgba(42,7,16,0) 0%, rgba(42,7,16,.6) 30%, rgba(42,7,16,.86) 60%, rgba(42,7,16,.92) 100%)' }}
      />
      <Drift />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={sequence(0.14, 0.2)}
        className="relative flex flex-col items-center px-[max(8%,calc(25svh_-_42vw))] [text-shadow:0_1px_3px_rgba(20,3,6,.75)]"
      >
        <motion.h2 variants={cinematic} className="font-heading text-[min(3.8svh,8vw)] leading-none tracking-[0.02em] text-ivory">
          Thank You
        </motion.h2>
        <motion.span variants={cinematic} aria-hidden="true" className="mt-[1.3svh] flex items-center gap-[0.7svh]">
          <span className="h-px w-[4.5svh] bg-gradient-to-r from-transparent to-gold-light" />
          <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-gold-light" />
          <span className="h-px w-[4.5svh] bg-gradient-to-l from-transparent to-gold-light" />
        </motion.span>
        <motion.p variants={cinematic} className="mt-[1.4svh] max-w-[min(32svh,74vw)] text-balance font-serif text-[min(1.75svh,3.7vw)] italic leading-[1.6] text-ivory/90">
          {CLOSING.message}
        </motion.p>
        <motion.p variants={cinematic} className="mt-[2svh] font-aurora text-[min(2.3svh,4.9vw)] leading-none tracking-[0.04em] text-gold-light">
          {COUPLE.short}
        </motion.p>
        <motion.p variants={cinematic} className="kicker mt-[0.9svh] text-[min(1svh,2.2vw)] text-gold-light/80">{shortDate}</motion.p>
      </motion.div>

      <footer className="relative mb-[max(1.8svh,env(safe-area-inset-bottom))] mt-[2.4svh]">
        <span aria-hidden="true" className="mx-auto mb-[1svh] block h-px w-[8svh] bg-gradient-to-r from-transparent via-gold-light/50 to-transparent" />
        <p className="font-display text-[min(0.9svh,2vw)] uppercase tracking-[0.28em] text-ivory/55">
          Crafted with <Heart className="inline h-[1svh] w-[1svh] -translate-y-px fill-[#e9a2a2] text-[#e9a2a2]" aria-label="love" /> by{' '}
          <span className="text-gold-light/80">Digitaliz Labs</span>
        </p>
      </footer>
    </div>
  </section>
);
