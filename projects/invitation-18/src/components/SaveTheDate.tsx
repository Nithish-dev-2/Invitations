import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Monogram } from './ui';
import confetti from 'canvas-confetti';
import { CEREMONY_START, TIMEZONE, WEDDING_DATE } from '../weddingDetails';

/*
  Save the date: three gold coins hide the day, month and year. A tap sweeps light across a coin
  and its foil lifts away in a scatter of sparkles; once all three are revealed, wine and gold
  confetti falls. Below, a live countdown set in one band between fine gold rules.
*/

const IMAGE = '/invitation-18/Assests/cc/savedate-dome.webp';

const TARGET = new Date(`${WEDDING_DATE}T${CEREMONY_START ?? '00:00'}:00${TIMEZONE.offset}`).getTime();
const day = new Date(`${WEDDING_DATE}T12:00:00`);
const COINS = [
  { label: 'Day', value: String(day.getDate()) },
  { label: 'Month', value: day.toLocaleDateString('en-GB', { month: 'short' }) },
  { label: 'Year', value: String(day.getFullYear()) },
];

const celebrate = () => {
  const colors = ['#6b1426', '#a8394c', '#e3c78f', '#b8935a', '#f8f1e3'];
  const base = { colors, disableForReducedMotion: true };
  confetti({ ...base, particleCount: 110, spread: 110, startVelocity: 42, origin: { y: 0.55 } });
  setTimeout(() => {
    confetti({ ...base, particleCount: 50, angle: 60, spread: 65, origin: { x: 0, y: 0.7 } });
    confetti({ ...base, particleCount: 50, angle: 120, spread: 65, origin: { x: 1, y: 0.7 } });
  }, 250);
};

/** One gold coin: a tap sweeps light across the foil, which then lifts away to show the date. */
const TapCoin: React.FC<{ value: string; label: string; delay: number; onReveal: () => void }> = ({ value, label, delay, onReveal }) => {
  const [state, setState] = useState<'idle' | 'opening' | 'open'>('idle');

  const open = () => {
    if (state !== 'idle') return;
    setState('opening');
    window.setTimeout(() => {
      setState('open');
      onReveal();
    }, 380);
  };

  const sparkles = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

  return (
    <div className="flex flex-col items-center">
      <div className="relative aspect-square w-[min(10.5svh,23vw)]">
        {/* The face beneath */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-full shadow-[0_6px_16px_rgba(20,3,8,0.45),inset_0_2px_8px_rgba(74,11,24,0.15)]"
          style={{ background: 'radial-gradient(circle at 40% 35%, #fffaf0 0%, #f6ead2 70%, #ead7b2 100%)' }}
        >
          <span aria-hidden="true" className="absolute inset-[6%] rounded-full border border-gold/60" />
          <motion.span
            initial={false}
            animate={state === 'open' ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-[min(3.2svh,6.8vw)] leading-none text-wine"
          >
            {value}
          </motion.span>
        </div>

        {/* Sparkles as the foil lifts */}
        {state !== 'idle' &&
          sparkles.map((ang, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -ml-[0.35svh] -mt-[0.35svh] h-[0.7svh] w-[0.7svh] bg-gold-light"
              initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 45 }}
              animate={{ x: Math.cos(ang) * 60, y: Math.sin(ang) * 60, opacity: 0, scale: 0.4, rotate: 45 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          ))}

        {/* The gold foil */}
        <motion.button
          type="button"
          onClick={open}
          disabled={state !== 'idle'}
          aria-label={`Tap to reveal the ${label.toLowerCase()}`}
          initial={false}
          animate={
            state === 'idle'
              ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
              : state === 'opening'
                ? { opacity: 1, scale: 1.06, filter: 'blur(0px)' }
                : { opacity: 0, scale: 1.25, filter: 'blur(4px)' }
          }
          transition={{ duration: state === 'opening' ? 0.35 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute inset-0 overflow-hidden rounded-full shadow-[0_6px_16px_rgba(20,3,8,0.5)] focus:outline-none ${state === 'idle' ? 'cursor-pointer' : 'pointer-events-none'}`}
          style={{ background: 'linear-gradient(140deg, #a77c3c 0%, #e3c78f 28%, #f6e3b4 48%, #c9a25e 70%, #8a6a35 100%)' }}
        >
          <span aria-hidden="true" className="absolute inset-[6%] rounded-full border border-[#fff3d6]/70" />
          <span aria-hidden="true" className="absolute inset-[11%] rounded-full border border-[#6e4512]/25" />
          <Monogram className="absolute left-1/2 top-1/2 h-[46%] -translate-x-1/2 -translate-y-1/2 opacity-80" fill="linear-gradient(165deg, #8a5a1c, #5e3c10)" />
          {/* Light sweeping across: slowly while waiting, quickly on the tap */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
            initial={{ x: '-120%' }}
            animate={state === 'idle' ? { x: ['-120%', '-120%', '260%'] } : { x: '260%' }}
            transition={state === 'idle' ? { duration: 4, times: [0, 0.55, 1], repeat: Infinity, delay } : { duration: 0.35 }}
          />
        </motion.button>

        {/* A soft halo inviting the tap */}
        {state === 'idle' && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-gold-light"
            animate={{ scale: [1, 1.22], opacity: [0.55, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: delay + 0.6 }}
          />
        )}
      </div>
      <p className="mr-[-0.3em] mt-[1.3svh] font-label text-[min(1.05svh,2.3vw)] font-semibold uppercase tracking-[0.3em] text-gold-light">{label}</p>
    </div>
  );
};

const useCountdown = () => {
  const calc = () => Math.max(0, TARGET - Date.now());
  const [left, setLeft] = useState(calc);
  useEffect(() => {
    const id = window.setInterval(() => setLeft(calc()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = Math.floor(left / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60, done: left === 0 };
};

export const SaveTheDate: React.FC = () => {
  const [count, setCount] = useState(0);
  const t = useCountdown();
  const reveal = useCallback(() => setCount((n) => n + 1), []);
  useEffect(() => {
    if (count === COINS.length) celebrate();
  }, [count]);

  const units = [
    { v: t.days, l: 'Days' },
    { v: t.hours, l: 'Hours' },
    { v: t.minutes, l: 'Minutes' },
    { v: t.seconds, l: 'Seconds' },
  ];

  return (
    <section id="save-the-date" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-burgundy-deep text-center">
      {/* The gilded dome (1086 × 1448), shown at its own shape; on phones its outer pillars trim */}
      <div className="relative h-[100svh] w-[75svh] shrink-0">
        <img
          src={IMAGE}
          alt="Sunlight streaming through the gilded dome of St. Stephen's Basilica"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-fill"
        />
        {/* The nave deepens softly below the dome, so the words read clearly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%]"
          style={{ background: 'linear-gradient(180deg, rgba(36,6,12,0) 0%, rgba(36,6,12,.55) 24%, rgba(36,6,12,.66) 55%, rgba(36,6,12,.72) 100%)' }}
        />
      </div>

      <div className="absolute inset-x-0 bottom-[5%] top-[36%] mx-auto flex w-[min(46svh,92vw)] flex-col items-center justify-center [text-shadow:0_1px_3px_rgba(20,3,6,.85),0_0_14px_rgba(20,3,6,.6)]">
        {/* Heading, on a soft wine glow so it reads over the gilded dome */}
        <div className="relative flex flex-col items-center">
          <span aria-hidden="true" className="pointer-events-none absolute -inset-x-[8svh] -inset-y-[3svh] -z-10 bg-[radial-gradient(ellipse_at_center,rgba(36,6,12,.72)_0%,rgba(36,6,12,.45)_45%,rgba(36,6,12,0)_72%)]" />
          <p className="font-label text-[min(1.45svh,3.1vw)] font-semibold uppercase tracking-[0.42em] mr-[-0.42em] text-[#fbefd6] [text-shadow:0_1px_3px_rgba(20,3,6,.95),0_0_12px_rgba(20,3,6,.8)]">
            Save the date
          </p>
          <h2 className="mt-[1svh] whitespace-nowrap font-heading text-[min(4.2svh,8vw)] leading-tight tracking-[0.01em] text-ivory [text-shadow:0_2px_6px_rgba(20,3,6,.9),0_0_18px_rgba(20,3,6,.7)]">
            Tap to Reveal
          </h2>
          <span aria-hidden="true" className="mt-[0.8svh] flex items-center gap-[0.7svh]">
            <span className="h-px w-[4svh] bg-gradient-to-r from-transparent to-gold-light" />
            <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-gold-light" />
            <span className="h-px w-[4svh] bg-gradient-to-l from-transparent to-gold-light" />
          </span>
        </div>
        <div className="relative mt-[1.4svh] h-[3svh] w-full" aria-live="polite">
          <motion.p
            initial={false}
            animate={{ opacity: count === COINS.length ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-x-0 top-0 font-serif text-[min(2svh,4.2vw)] italic leading-snug text-ivory/90"
          >
            Tap each gold coin to discover our wedding day
          </motion.p>
          <motion.p
            initial={false}
            animate={count === COINS.length ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.7, delay: count === COINS.length ? 0.3 : 0 }}
            className="absolute inset-x-0 top-0 font-heading text-[min(2.6svh,5.6vw)] italic leading-none text-gold-light"
          >
            See you there!
          </motion.p>
        </div>

        <div className="mt-[2.2svh] flex items-start justify-center gap-[min(3.4svh,6vw)] [text-shadow:none]">
          {COINS.map((c, i) => (
            <TapCoin key={c.label} value={c.value} label={c.label} delay={i * 0.5} onReveal={reveal} />
          ))}
        </div>

        {/* Countdown: one band between fine gold rules */}
        <div className="mt-[4.4svh] w-full">
          <div className="flex items-center justify-center gap-[1.2svh]">
            <span className="h-px w-[5svh] bg-gradient-to-r from-transparent to-gold-light/80" />
            <p className="mr-[-0.34em] font-label text-[min(1.1svh,2.4vw)] font-semibold uppercase tracking-[0.34em] text-gold-light">Counting down to forever</p>
            <span className="h-px w-[5svh] bg-gradient-to-l from-transparent to-gold-light/80" />
          </div>
          <div className="mx-auto mt-[1.6svh] grid max-w-[min(40svh,88vw)] grid-cols-4 border-y border-gold-light/40 py-[1.6svh]">
            {units.map((u, i) => (
              <div key={u.l} className={`flex flex-col items-center ${i ? 'border-l border-gold-light/30' : ''}`}>
                <span className="font-heading text-[min(3.8svh,8vw)] leading-none tabular-nums text-ivory">{String(u.v).padStart(2, '0')}</span>
                <span className="mr-[-0.22em] mt-[0.8svh] font-label text-[min(0.95svh,2.1vw)] uppercase tracking-[0.22em] text-gold-light/90">{u.l}</span>
              </div>
            ))}
          </div>
          {t.done && <p className="mt-[1.4svh] font-serif text-[min(2svh,4.2vw)] italic text-ivory">Today is the day!</p>}
        </div>
      </div>
    </section>
  );
};
