/**
 * SaptapadiSection.tsx — The Seven Sacred Steps (சப்தபதி)
 * Background: saptapadi.webp (Agni Homa Kundam + peacock brass kuthuvilakku + lotus uruli).
 * GSAP: ScrollTrigger sequential footstep reveal walking down toward the sacred fire.
 * Framer Motion: interactive tap-to-spotlight vow selector.
 */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { useParallax, useScrollReveal } from '../useGsap';
import { ASSETS, SAPTAPADI } from '../weddingDetails';
import { FootprintIcon, SectionHeading } from './ui';

export const SaptapadiSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const sectionRef = useParallax<HTMLElement>('img.parallax-fire', 34);
  const stepsRef = useScrollReveal<HTMLDivElement>('[data-vow-step]', {
    stagger: 0.09,
    y: 22,
    start: 'top 90%',
  });

  const currentVow = SAPTAPADI.find((v) => v.step === activeStep) ?? SAPTAPADI[0];

  return (
    <section
      ref={sectionRef}
      id="saptapadi"
      className="blend-soft relative isolate flex min-h-[110svh] w-full justify-center overflow-hidden bg-teak-deep"
    >
      {/* Ambient wide backdrop */}
      <img
        src={ASSETS.saptapadi}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl brightness-40"
      />

      <div className="relative flex min-h-[110svh] w-full max-w-[30rem] shrink-0 flex-col justify-between overflow-hidden bg-teak-deep">
        {/* Sacred Agni Homa Kundam photo anchored cleanly so bottom fire & lamps remain visible */}
        <img
          src={ASSETS.saptapadi}
          alt="Sacred copper Vedic Agni Homa Kundam burning brightly flanked by peacock brass kuthuvilakku lamps, banana leaves, and lotus flowers"
          loading="lazy"
          className="parallax-fire pointer-events-none absolute inset-0 h-[112%] w-full object-cover object-bottom will-change-transform"
        />

        {/* Upper dark veil for crystal legibility; lighter over the glowing Agni below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,12,8,0.88) 0%, rgba(24,12,8,0.78) 54%, rgba(24,12,8,0.42) 78%, rgba(24,12,8,0.22) 86%, rgba(46,9,15,0.88) 100%)',
          }}
        />

        <div className="relative z-10 flex w-full flex-col items-center px-[5.5%] pb-[32svh] pt-[7svh]">
          <SectionHeading
            kickerEn="Seven Sacred Vows Around Agni"
            kickerTa="அக்கினி சாட்சியாக ஏழு அடிகள்"
            titleEn="Saptapadi"
            titleTa="சப்தபதி"
            tone="dark"
          />

          {/* Interactive Active Step Highlight Pill */}
          <motion.div
            key={currentVow.step}
            initial={{ opacity: 0.5, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="mt-[2svh] flex w-full items-center gap-[1.4svh] rounded-[1.4svh] border border-gold-light/55 bg-ivory/94 px-[2svh] py-[1.4svh] shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            <span
              className="flex h-[4.6svh] w-[4.6svh] shrink-0 items-center justify-center rounded-full shadow-inner"
              style={{ backgroundColor: `${currentVow.accent}20`, border: `1px solid ${currentVow.accent}` }}
            >
              <FootprintIcon color={currentVow.accent} className="h-[2.8svh] w-[2.8svh]" />
            </span>
            <div className="min-w-0 flex-1 text-left">
              <p className="kicker flex items-center gap-1.5 text-[min(0.9svh,2vw)] font-bold text-maroon">
                <Flame className="h-[1.2svh] w-[1.2svh] text-marigold" />
                Step {currentVow.step} of 7 &middot;{' '}
                <span className="tamil tracking-normal normal-case">படி {currentVow.step}</span>
              </p>
              <p className="mt-[0.2svh] font-heading text-[min(1.85svh,4vw)] font-semibold leading-snug text-ink">
                {currentVow.en}
              </p>
              <p className="tamil text-[min(1.3svh,2.85vw)] font-medium leading-snug text-emerald">
                {currentVow.ta}
              </p>
            </div>
          </motion.div>

          {/* 7 Footstep Cards Walking Along a Golden Thread */}
          <div ref={stepsRef} className="relative mt-[2.2svh] flex w-full flex-col gap-[1svh]">
            {/* Vertical gold guide thread connecting footsteps */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[2svh] left-[2.5svh] top-[2svh] w-px bg-gradient-to-b from-gold/15 via-gold/60 to-gold/15"
            />

            {SAPTAPADI.map((vow) => {
              const selected = vow.step === activeStep;
              return (
                <button
                  data-vow-step
                  key={vow.step}
                  type="button"
                  onClick={() => setActiveStep(vow.step)}
                  className={`group relative flex w-full items-center gap-[1.4svh] rounded-[1.2svh] border px-[1.5svh] py-[1.15svh] text-left transition-all ${
                    selected
                      ? 'border-gold-light bg-maroon/88 shadow-[0_10px_24px_rgba(0,0,0,0.4)]'
                      : 'border-gold/25 bg-teak-deep/68 hover:border-gold/55 hover:bg-teak-deep/85'
                  } backdrop-blur-sm`}
                >
                  {/* Step Footprint Badge */}
                  <span
                    className="relative z-10 flex h-[3.6svh] w-[3.6svh] shrink-0 items-center justify-center rounded-full border border-gold-light/60 bg-ivory shadow-sm transition-transform group-hover:scale-105"
                  >
                    <FootprintIcon color={vow.accent} className="h-[2.2svh] w-[2.2svh]" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-serif text-[min(1.75svh,3.7vw)] font-semibold leading-snug text-ivory">
                        {vow.en}
                      </p>
                      <span className="font-display text-[min(1svh,2.2vw)] font-semibold text-gold-light/85">
                        0{vow.step}
                      </span>
                    </div>
                    <p className="tamil mt-[0.2svh] text-[min(1.25svh,2.7vw)] leading-snug text-gold-light">
                      {vow.ta}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
