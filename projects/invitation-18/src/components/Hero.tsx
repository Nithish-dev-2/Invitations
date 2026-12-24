import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { COUPLE, VERSE, WEDDING_DATE } from '../weddingDetails';
import { cinematic, sequence } from '../motion';
import { Monogram } from './ui';

/*
  The invitation reveal: St. Stephen's Basilica at golden hour, seen through a carved stone arch
  hung with a brass lantern, burgundy blossoms and a velvet drape. One screen tall; the artwork
  (887 × 1774, 1 : 2) is shown whole in a centred column, never stretched, with a blurred copy
  filling the sides on wide screens. Everything rests in the open sky between the lantern and the
  dome — the CC crest, the names, the date and Psalm 126:3 — leaving the basilica clear below.
*/

const IMAGE = '/invitation-18/Assests/cc/hero-basilica-arch.webp';

const day = new Date(`${WEDDING_DATE}T12:00:00`);
const weekday = day.toLocaleDateString('en-GB', { weekday: 'long' });
const dateLine = day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const Divider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <motion.span variants={cinematic} aria-hidden="true" className={`flex items-center gap-[0.7svh] ${className}`}>
    <span className="h-px w-[4svh] bg-gradient-to-r from-transparent to-[#9a6a2a]" />
    <span className="h-[0.45svh] w-[0.45svh] rotate-45 bg-[#9a6a2a]" />
    <span className="h-px w-[4svh] bg-gradient-to-l from-transparent to-[#9a6a2a]" />
  </motion.span>
);

interface HeroProps {
  isRevealed?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isRevealed = true }) => (
  <section id="home" className="relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-burgundy-deep text-center">
    <img src={IMAGE} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />

    <div className="relative h-[100svh] w-[50svh] shrink-0 overflow-hidden">
      <motion.img
        src={IMAGE}
        alt="St. Stephen's Basilica in Budapest at golden hour, seen through a stone arch with a lantern, burgundy blossoms and a velvet drape"
        initial={{ scale: 1.12, opacity: 0.7 }}
        animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 1.12, opacity: 0.7 }}
        transition={{ duration: 3.5, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-fill"
      />
      {/* The faintest ivory light behind the words, so they rest softly on the sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[12%] h-[36%]"
        style={{ background: 'radial-gradient(ellipse 48% 50% at 50% 50%, rgba(255,248,238,.68) 0%, rgba(255,248,238,.32) 55%, rgba(255,248,238,0) 100%)' }}
      />

      <motion.div
        initial="hidden"
        animate={isRevealed ? "visible" : "hidden"}
        variants={sequence(0.16, 0.35)}
        className="absolute inset-x-[max(18%,calc(25svh_-_34vw))] top-[15.5%] flex flex-col items-center"
      >
        <motion.div variants={cinematic} className="relative h-[6.6svh] w-[6.6svh]">
          {/* Soft light behind the crest */}
          <span aria-hidden="true" className="absolute -inset-[1.6svh] rounded-full bg-[radial-gradient(circle,rgba(255,246,228,.75)_0%,rgba(255,246,228,.35)_45%,rgba(255,246,228,0)_70%)]" />
          {/* Ivory medallion with a double gold rim */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full p-[2px] shadow-[0_4px_14px_rgba(90,30,10,.35)]"
            style={{ background: 'linear-gradient(160deg, #f6e3b4 0%, #c9a25e 35%, #f3dca6 55%, #8a6a35 100%)' }}
          >
            <span className="flex h-full w-full items-center justify-center rounded-full" style={{ background: 'radial-gradient(circle at 40% 35%, #fffaf0 0%, #f8efdc 60%, #ecdcbc 100%)' }}>
              <span className="absolute inset-[4px] rounded-full border border-[#b8935a]/55" />
            </span>
          </span>
          <Monogram
            className="absolute left-1/2 top-1/2 h-[68%] -translate-x-1/2 -translate-y-1/2 [filter:drop-shadow(0_1px_0.5px_rgba(90,50,10,.35))]"
            fill="linear-gradient(165deg, #b8862f 0%, #8a5a1c 45%, #c9973f 62%, #5e3c10 100%)"
          />
        </motion.div>
        <motion.h1
          variants={cinematic}
          className="mt-[2svh] whitespace-nowrap font-aurora text-[min(3.3svh,7.4vw)] leading-none tracking-[0.04em] text-[#5a0f1f] [text-shadow:0_0_12px_rgba(255,244,234,.9)]"
        >
          {COUPLE.groom.name}
          <span className="mx-[0.35em] text-[0.8em] text-[#9a6a2a]">&amp;</span>
          {COUPLE.bride.name}
        </motion.h1>
        <Divider className="mt-[1.6svh]" />

        <motion.p variants={cinematic} className="kicker mt-[2.2svh] text-[max(9px,1.1svh)] font-semibold text-[#7a5420] [text-shadow:0_0_10px_rgba(255,246,236,.95),0_0_2px_rgba(255,246,236,.9)]">
          {weekday}
        </motion.p>
        <motion.p variants={cinematic} className="mt-[0.9svh] whitespace-nowrap font-heading text-[min(2.6svh,5.8vw)] leading-none tracking-[0.01em] text-[#5a0f1f] [text-shadow:0_0_10px_rgba(255,246,236,.95),0_0_2px_rgba(255,246,236,.9)]">
          {dateLine}
        </motion.p>

        <motion.blockquote
          variants={cinematic}
          className="mt-[2.2svh] max-w-[min(28svh,64vw)] text-balance font-serif text-[min(2svh,4.3vw)] font-semibold italic leading-[1.42] text-[#3a0c14] [text-shadow:0_0_10px_rgba(255,246,236,.95),0_0_2px_rgba(255,246,236,.9)]"
        >
          &ldquo;{VERSE.text}&rdquo;
        </motion.blockquote>
        <motion.p variants={cinematic} className="kicker mt-[1svh] text-[max(9px,1.05svh)] font-semibold text-[#7a5420] [text-shadow:0_0_10px_rgba(255,246,236,.95),0_0_2px_rgba(255,246,236,.9)]">
          {VERSE.ref}
        </motion.p>
      </motion.div>

      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-[6%] left-1/2 -translate-x-1/2 text-ivory [filter:drop-shadow(0_1px_3px_rgba(60,20,10,.6))]"
      >
        <motion.span className="block" animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="h-[2.4svh] w-[2.4svh]" strokeWidth={1.4} />
        </motion.span>
      </motion.span>
    </div>
  </section>
);
