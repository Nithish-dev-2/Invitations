import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { WELCOME } from '../weddingDetails';
import { cinematic, sequence } from '../motion';
import { Flourish } from './ui';

/* "Welcome to our corner" — the couple's photograph in an arched frame and a warm hello. */
export const Welcome: React.FC = () => (
  <section id="welcome" className="blend-soft relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-7 py-16 text-center">
    <img src="/invitation-18/Assests/cc/welcome-satin.webp" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={sequence(0.14, 0.05)}
      className="flex w-full flex-col items-center"
    >
      <motion.p variants={cinematic} className="kicker text-gold-light">Welcome to</motion.p>
      <motion.h2 variants={cinematic} className="mt-2.5 font-heading text-[clamp(2rem,9vw,2.6rem)] leading-tight tracking-[0.01em] text-ivory [text-shadow:0_2px_12px_rgba(20,3,8,.6)]">
        Our Little Corner
      </motion.h2>

      {/* Arched photograph with an offset gold line */}
      <motion.div variants={cinematic} className="relative mt-7 w-[min(72vw,290px)]">
        <span aria-hidden="true" className="absolute -inset-[9px] rounded-t-full border border-gold-light/60" />
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-full shadow-[0_24px_50px_rgba(20,3,8,0.55)]">
          <img src={WELCOME.photo.src} alt={WELCOME.photo.alt} loading="lazy" className="h-full w-full object-cover object-[40%_center]" />
        </div>
        <span className="absolute -bottom-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-gold/60 bg-ivory shadow-md">
          <Heart className="h-4 w-4 fill-wine text-wine" />
        </span>
      </motion.div>

      <motion.div variants={cinematic} className="mt-10 text-gold-light">
        <Flourish />
      </motion.div>
      <motion.p variants={cinematic} className="mt-4 max-w-[21rem] text-balance font-serif text-[1.22rem] font-medium italic leading-relaxed text-ivory/90 [text-shadow:0_1px_8px_rgba(20,3,8,.6)]">
        {WELCOME.message}
      </motion.p>
    </motion.div>
  </section>
);
