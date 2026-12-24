import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CEREMONY_START_ISO, COUPLE } from '../weddingDetails';
import { cinematic, sequence } from '../motion';

/*
  Hero section matching the Invitation 13 reference typography & composition:
  - 3-line Cormorant Garamond italic opening quote below the top jasmine garland
  - Groom name, lowercase Courgette "weds", and Bride name in Peristiwa script
  - Clean 4-column Cinzel hairline countdown (no plaque boxes)
  Framed inside Invitation 19's golden mandapam courtyard artwork with a smooth
  burgundy base blend into WeddingMessageSection.
*/

const IMAGE = '/invitation-19/assets/hk/hero-mandapam.webp';

function getTimeRemaining(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  };
}

interface HeroProps {
  isRevealed?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isRevealed = true }) => {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(CEREMONY_START_ISO));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(CEREMONY_START_ISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds },
  ];

  return (
    <section
      id="home"
      aria-label="Wedding invitation for Harikumar S.K. and Dr. Muvileswari S.C."
      className="relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-[#46020a] text-center"
    >
      {/* Blurred wide-screen ambient backdrop */}
      <img
        src={IMAGE}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl"
      />

      {/* Centered mobile column */}
      <div className="relative h-[100svh] w-full max-w-[30rem] shrink-0 overflow-hidden bg-[#f5e7d0]">
        <motion.img
          src={IMAGE}
          alt="Carved golden ivory temple arch with jasmine garlands above and sacred wedding mandapam below"
          initial={{ scale: 1.1, opacity: 0.72 }}
          animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0.72 }}
          transition={{ duration: 3.2, ease: 'easeOut' }}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top sm:object-[50%_28%]"
        />

        {/* Soft ivory parchment glow behind centered quote, names & countdown */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[11%] h-[50%]"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 48%, rgba(255,248,238,0.68) 0%, rgba(255,248,238,0.3) 56%, rgba(255,248,238,0) 100%)',
          }}
        />

        {/* Centered lockup cleanly between jasmine garlands and mandapam */}
        <motion.div
          initial="hidden"
          animate={isRevealed ? 'visible' : 'hidden'}
          variants={sequence(0.14, 0.22)}
          className="hero-v2__content absolute inset-x-[6%] top-[14.6%] z-10 flex flex-col items-center text-center"
        >
          {/* 3-line Cormorant Garamond italic opening quote */}
          <motion.p
            variants={cinematic}
            data-hero-quote
            className="mx-auto w-full max-w-[340px] font-serif text-[clamp(12px,min(3.45vw,1.72svh),15.5px)] font-semibold italic leading-[1.42] tracking-[0.018em] text-[#6b3828] [text-shadow:0_1px_0_rgba(255,252,241,0.95),0_2px_7px_rgba(87,43,20,0.14)]"
          >
            <span className="whitespace-nowrap">&ldquo;Two hearts found their way</span>
            <br />
            <span className="whitespace-nowrap">to each other, and from this moment on,</span>
            <br />
            <span className="whitespace-nowrap">every road leads home.&rdquo;</span>
          </motion.p>

          {/* Groom & Bride stacked in Peristiwa script with Courgette lowercase "weds" */}
          <div
            data-hero-names
            className="mt-[clamp(22px,3.8svh,34px)] flex w-full flex-col items-center text-center"
          >
            <motion.h1
              variants={cinematic}
              data-hero-groom
              className="m-0 whitespace-nowrap font-['Peristiwa',cursive] text-[clamp(46px,min(13.2vw,7svh),60px)] font-normal leading-[1.02] tracking-[0.01em] text-[#4f1419] [text-shadow:0_1px_0_rgba(255,250,236,0.9),0_3px_9px_rgba(82,39,18,0.16)]"
            >
              {COUPLE.groom.shortName}
            </motion.h1>

            <motion.div
              variants={cinematic}
              data-hero-weds
              className="mt-[clamp(2px,0.35svh,4px)] mb-[clamp(12px,2.2svh,20px)] whitespace-nowrap text-center font-['Courgette',cursive] text-[clamp(22px,min(6.2vw,3.1svh),28px)] font-normal leading-[1.12] tracking-[0.02em] text-[#9c6c2d] [text-shadow:0_1px_0_rgba(255,252,242,0.95),0_2px_8px_rgba(105,52,18,0.14)]"
            >
              weds
            </motion.div>

            <motion.h2
              variants={cinematic}
              data-hero-bride
              className="m-0 whitespace-nowrap font-['Peristiwa',cursive] text-[clamp(46px,min(13.2vw,7svh),60px)] font-normal leading-[1.02] tracking-[0.01em] text-[#4f1419] [text-shadow:0_1px_0_rgba(255,250,236,0.9),0_3px_9px_rgba(82,39,18,0.16)]"
            >
              {COUPLE.bride.shortName}
            </motion.h2>
          </div>

          {/* 4-column hairline Cinzel live countdown */}
          <motion.div
            variants={cinematic}
            data-hero-countdown
            className="mx-auto mt-[clamp(26px,4.3svh,44px)] grid w-full max-w-[322px] grid-cols-4 items-center divide-x divide-[#9A7248]/40 px-1 py-2 sm:max-w-[356px]"
          >
            {timeUnits.map(({ label, value }) => (
              <div key={label} className="flex flex-col items-center justify-center px-1 py-1 text-center">
                <span className="font-['Cinzel',serif] text-[clamp(27px,min(7.8vw,4svh),36px)] font-medium leading-none tracking-tight text-[#522832] tabular-nums">
                  {String(value).padStart(2, '0')}
                </span>
                <span className="mt-2 font-['Cinzel',serif] text-[clamp(7.5px,2.1vw,9.5px)] font-semibold uppercase leading-tight tracking-[0.2em] text-[#7A5638]">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Subtle bottom edge blend into MessageSection burgundy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-14"
          style={{
            background:
              'linear-gradient(180deg, rgba(70,2,10,0) 0%, rgba(70,2,10,0.35) 56%, rgba(70,2,10,0.82) 86%, #46020a 100%)',
          }}
        />
      </div>
    </section>
  );
};
