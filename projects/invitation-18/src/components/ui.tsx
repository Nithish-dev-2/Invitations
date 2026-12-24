import React from 'react';
import { motion } from 'framer-motion';
import { cinematic, sequence } from '../motion';

/** Fine antique-gold scroll with a diamond at its heart. */
export const Flourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 120 14" className={`h-[12px] w-auto ${className}`} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
    <path d="M60 7 l3.5 -3.5 l3.5 3.5 l-3.5 3.5 z" fill="currentColor" stroke="none" transform="translate(-3.5 0)" />
    <path d="M52 7 C 46 7, 44 2, 39 3 C 34 4, 35 10, 39 10 C 42 10, 42 6, 39 6.5" />
    <path d="M68 7 C 74 7, 76 2, 81 3 C 86 4, 85 10, 81 10 C 78 10, 78 6, 81 6.5" />
    <path d="M35 7 H 6" />
    <path d="M85 7 H 114" />
  </svg>
);

/** The CC monogram, drawn through a mask so it takes any fill. */
export const Monogram: React.FC<{ className?: string; fill?: string }> = ({
  className = '',
  fill = 'linear-gradient(170deg, #f6e3b4 0%, #d9b46e 40%, #f0d69e 60%, #a77c3c 100%)',
}) => <div aria-hidden="true" className={`monogram ${className}`} style={{ background: fill }} />;

/** Kicker, script title and flourish — the heading used by every section. */
export const Heading: React.FC<{ kicker: string; title: string; tone?: 'light' | 'dark'; className?: string }> = ({
  kicker,
  title,
  tone = 'light',
  className = '',
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.6 }}
    variants={sequence(0.12, 0.05)}
    className={`flex flex-col items-center text-center ${className}`}
  >
    <motion.p variants={cinematic} className={`kicker ${tone === 'light' ? 'text-gold-deep' : 'text-gold-light'}`}>
      {kicker}
    </motion.p>
    <motion.h2
      variants={cinematic}
      className={`mt-2.5 font-heading text-[clamp(2rem,9vw,2.6rem)] leading-tight tracking-[0.01em] ${tone === 'light' ? 'text-wine' : 'text-ivory'}`}
    >
      {title}
    </motion.h2>
    <motion.div variants={cinematic} className={tone === 'light' ? 'text-gold' : 'text-gold-light'}>
      <Flourish className="mt-1" />
    </motion.div>
  </motion.div>
);

/** Reveals its content gently as it scrolls into view. */
export const Reveal: React.FC<{ children: React.ReactNode; className?: string; amount?: number }> = ({
  children,
  className = '',
  amount = 0.3,
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount }}
    variants={cinematic}
    className={className}
  >
    {children}
  </motion.div>
);

/** Long date, e.g. "Wednesday, 23 December 2026". */
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export const goldButton =
  'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 font-display text-[11px] font-bold uppercase tracking-[0.26em] text-burgundy shadow-[0_10px_24px_rgba(42,7,16,0.28)] transition-transform hover:-translate-y-px disabled:opacity-60';
export const goldButtonStyle = { background: 'linear-gradient(180deg, #f6e3b4 0%, #e0c07f 55%, #c9a25e 100%)' };
