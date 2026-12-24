import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { HeroSceneBackdrop } from './HeroSceneBackdrop';
import { WelcomePlaqueText } from './WelcomePlaqueText';
import { HeroCoupleBanner } from './HeroCoupleBanner';
import { CountdownStrip } from './CountdownStrip';

interface HeroSectionProps {
  details: WeddingDetails;
  isRevealed: boolean;
}

/**
 * HeroSection.tsx
 * First-time bespoke "Sacred Lamp Awakening & Temple Veil Reveal" (~3.4s, unhurried & poetic):
 *  1. Twilight iris veil softly clears outward from the kuthuvilakku oil lamp as camera eases back (0.0s–2.2s)
 *  2. Ceremonial jasmine & rose petals drift downward past the garlanded doorway (0.25s–2.9s)
 *  3. Royal blue hanging board reveals "Vanakkam · Welcome" with a sweeping golden glint (0.65s–1.65s)
 *  4. "TO THE WEDDING OF" settles, "Karthik & Meera" writes smoothly across parchment, and family message rises (1.15s–2.75s)
 *  5. Brass countdown dividers grow upward and 4 time units rise one by one (2.15s–3.35s)
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ details, isRevealed }) => {
  const stageRef = useRef<HTMLDivElement>(null);

  // Hold pre-reveal state cleanly hidden until OpeningPage finishes dissolving
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || isRevealed) return;
    const targets = stage.querySelectorAll<HTMLElement>(
      '[data-plaque-left], [data-plaque-dot], [data-plaque-right], [data-hero-eyebrow], [data-hero-names], [data-hero-family], [data-countdown-unit], [data-countdown-divider]'
    );
    gsap.set(targets, { opacity: 0 });
  }, [isRevealed]);

  // Trigger slow bespoke entrance choreography when revealed
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !isRevealed) return;

    const allTargets = stage.querySelectorAll<HTMLElement>(
      '[data-plaque-left], [data-plaque-dot], [data-plaque-right], [data-hero-eyebrow], [data-hero-names], [data-hero-family], [data-countdown-unit], [data-countdown-divider]'
    );

    if (prefersReducedMotion()) {
      gsap.set(allTargets, { opacity: 1, y: 0, scale: 1, scaleY: 1, clipPath: 'none' });
      return;
    }

    const ctx = gsap.context(() => {
      const scene = stage.querySelector<HTMLElement>('[data-hero-scene]');
      const lampDawn = stage.querySelector<HTMLElement>('[data-lamp-dawn]');
      const introPetals = stage.querySelectorAll<HTMLElement>('[data-intro-petal]');
      const plaqueLeft = stage.querySelector<HTMLElement>('[data-plaque-left]');
      const plaqueDot = stage.querySelector<HTMLElement>('[data-plaque-dot]');
      const plaqueRight = stage.querySelector<HTMLElement>('[data-plaque-right]');
      const plaqueGlint = stage.querySelector<HTMLElement>('[data-plaque-glint]');
      const eyebrow = stage.querySelector<HTMLElement>('[data-hero-eyebrow]');
      const names = stage.querySelector<HTMLElement>('[data-hero-names]');
      const family = stage.querySelector<HTMLElement>('[data-hero-family]');
      const countdownUnits = stage.querySelectorAll<HTMLElement>('[data-countdown-unit]');
      const countdownDividers = stage.querySelectorAll<HTMLElement>('[data-countdown-divider]');
      const lampFlame = stage.querySelector<HTMLElement>('[data-lamp-flame]');
      const sideLampFlames = stage.querySelectorAll<HTMLElement>('[data-side-lamp-flame]');
      const doorwayGlow = stage.querySelector<HTMLElement>('[data-doorway-glow]');
      const particles = stage.querySelectorAll<HTMLElement>('[data-hero-particle]');

      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // 1. Slow temple-home dolly pullback & soft circular golden lamp radiance (0.00s - 2.35s)
      if (scene) {
        tl.fromTo(
          scene,
          { scale: 1.07, transformOrigin: '53.2% 56.2%' },
          { scale: 1, duration: 2.35, ease: 'power2.out' },
          0
        );
      }
      if (lampDawn) {
        tl.fromTo(
          lampDawn,
          { opacity: 0.85, scale: 0.35 },
          { opacity: 0, scale: 1.35, duration: 1.95, ease: 'power2.out' },
          0
        );
      }

      // 2. First-arrival jasmine & rose petal shower (0.25s - 2.95s)
      introPetals.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 18);
        const dy = Number(el.dataset.dy ?? 220);
        const rot = Number(el.dataset.rot ?? 120);
        const delay = Number(el.dataset.delay ?? 0.3);

        tl.fromTo(
          el,
          { autoAlpha: 0, x: 0, y: 0, rotation: 0, scale: 0.75 },
          {
            autoAlpha: 0.92,
            x: dx * 0.45,
            y: dy * 0.4,
            rotation: rot * 0.45,
            scale: 1,
            duration: 0.95,
            ease: 'sine.out',
          },
          delay
        ).to(
          el,
          {
            autoAlpha: 0,
            x: dx,
            y: dy,
            rotation: rot,
            scale: 0.82,
            duration: 1.35,
            ease: 'sine.in',
          },
          delay + 0.9
        );
      });

      // 3. Royal blue sign word-by-word reveal + golden glint (0.65s - 1.75s)
      if (plaqueLeft) {
        tl.fromTo(
          plaqueLeft,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          0.65
        );
      }
      if (plaqueDot) {
        tl.fromTo(
          plaqueDot,
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(2.2)' },
          0.95
        );
      }
      if (plaqueRight) {
        tl.fromTo(
          plaqueRight,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          1.05
        );
      }
      if (plaqueGlint) {
        tl.fromTo(
          plaqueGlint,
          { opacity: 0, xPercent: -120 },
          { opacity: 1, xPercent: 420, duration: 1.15, ease: 'power2.inOut' },
          1.12
        );
      }

      // 4. Parchment calligraphy banner: eyebrow spacing settle -> calligraphic name write -> family line (1.20s - 2.90s)
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' },
          1.22
        );
      }
      if (names) {
        tl.fromTo(
          names,
          { opacity: 0, y: 8, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.25,
            ease: 'power2.out',
            clearProps: 'clipPath',
          },
          1.55
        );
      }
      if (family) {
        tl.fromTo(
          family,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' },
          2.25
        );
      }

      // 5. Countdown brass dividers grow upward & 4 pillars rise one by one (2.25s - 3.45s)
      if (countdownDividers.length) {
        tl.fromTo(
          countdownDividers,
          { opacity: 0, scaleY: 0, transformOrigin: '50% 100%' },
          { opacity: 1, scaleY: 1, duration: 0.75, stagger: 0.16, ease: 'power3.out' },
          2.25
        );
      }
      if (countdownUnits.length) {
        tl.fromTo(
          countdownUnits,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.16, ease: 'power3.out' },
          2.35
        );
      }

      // Ambient loop A: Living kuthuvilakku oil lamp flame flicker & doorway warmth
      if (lampFlame) {
        gsap.to(lampFlame, {
          scale: 1.16,
          opacity: 0.92,
          duration: 1.65,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sideLampFlames.length) {
        gsap.to(sideLampFlames, {
          scale: 1.15,
          opacity: 0.9,
          duration: 1.85,
          stagger: 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (doorwayGlow) {
        gsap.to(doorwayGlow, {
          scale: 1.08,
          opacity: 0.88,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.3,
        });
      }

      // Ambient loop B: Drifting jasmine buds, rose petals & warm dust motes
      particles.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 12);
        const dy = Number(el.dataset.dy ?? 34);
        const rot = Number(el.dataset.rot ?? 45);
        const duration = Number(el.dataset.duration ?? 6.5);
        const delay = Number(el.dataset.delay ?? 0);

        const loop = gsap.timeline({ repeat: -1, delay });
        loop
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, rotation: 0, scale: 0.72 },
            {
              opacity: 0.85,
              x: dx * 0.48,
              y: dy * 0.45,
              rotation: rot * 0.45,
              scale: 1,
              duration: duration * 0.45,
              ease: 'sine.out',
            }
          )
          .to(el, {
            opacity: 0,
            x: dx,
            y: dy,
            rotation: rot,
            scale: 0.75,
            duration: duration * 0.55,
            ease: 'sine.in',
          });
      });
    }, stage);

    return () => ctx.revert();
  }, [isRevealed]);

  return (
    <section
      aria-label="Wedding Hero Celebration"
      className="relative w-full overflow-hidden bg-[#11370b]"
    >
      {/* Full 100vh Hero Canvas — locked via size container queries so plaque, arch copy & countdown never drift */}
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden"
      >
        <HeroSceneBackdrop bgSrc={details.assets.heroBg} />

        <WelcomePlaqueText label={details.hero.welcomeLabel} />

        <HeroCoupleBanner
          eyebrow={details.hero.eyebrow}
          groomName={details.groomName}
          brideName={details.brideName}
          familyLine={details.hero.familyLine}
        />

        <CountdownStrip targetDateISO={details.hero.weddingDateISO} />
      </div>
    </section>
  );
};
