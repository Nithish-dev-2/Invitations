import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { SECTION_BOTTOM_FADE_STYLE } from '../common/ScrollNextMedallion';
import { MarriageAtmosphere } from './MarriageAtmosphere';
import { MarriageContent } from './MarriageContent';

interface MarriageSectionProps {
  details: WeddingDetails;
  onActiveInViewChange?: (inView: boolean) => void;
}

/**
 * MarriageSection.tsx
 * Section 6: Sacred Marriage Ceremony & Sanctuary Velvet Arch (~3.0s ScrollTrigger Choreography):
 *  - Blended cleanly beneath Reception's feathered bottom dissolve (-9.0dvh overlap, 109dvh stage)
 *  - Arched cathedral dome reveals radiant altar Cross, pews & warm candlelight overhead
 *  - Floral Gold-Rimmed Parchment Circle ("Feb 8") rises gracefully across dome-to-plaque seam
 *  - "THE MARRIAGE CEREMONY", dividers, "Marriage Time / 11 AM to 12 PM", and clickable
 *    "Peter & Paul Church" Maps link unveil smoothly inside the rounded burgundy card
 */
export const MarriageSection: React.FC<MarriageSectionProps> = ({
  details,
  onActiveInViewChange,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !onActiveInViewChange) return;
    const obs = new IntersectionObserver(
      ([entry]) => onActiveInViewChange(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, [onActiveInViewChange]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (prefersReducedMotion()) {
      gsap.set(
        stage.querySelectorAll(
          '[data-marriage-crest], [data-marriage-date], [data-marriage-heading], [data-marriage-divider], [data-marriage-time], [data-marriage-venue], [data-marriage-actions]'
        ),
        { opacity: 1, y: 0, scale: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const crest = stage.querySelector<HTMLElement>('[data-marriage-crest]');
      const dateEl = stage.querySelector<HTMLElement>('[data-marriage-date]');
      const headingEl = stage.querySelector<HTMLElement>('[data-marriage-heading]');
      const dividers = stage.querySelectorAll<HTMLElement>('[data-marriage-divider]');
      const timeBlock = stage.querySelector<HTMLElement>('[data-marriage-time]');
      const venueBlock = stage.querySelector<HTMLElement>('[data-marriage-venue]');
      const actionsBlock = stage.querySelector<HTMLElement>('[data-marriage-actions]');
      const crossGlow = stage.querySelector<HTMLElement>('[data-marriage-cross-glow]');
      const candleGlows = stage.querySelectorAll<HTMLElement>('[data-marriage-candle-glow]');
      const cornerFlora = stage.querySelectorAll<HTMLElement>('[data-marriage-corner-flora]');
      const petals = stage.querySelectorAll<HTMLElement>('[data-marriage-petal]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 76%',
          once: true,
        },
      });

      // 1. Cathedral cross aura & circular floral date crest emerge cleanly onto the arch seam
      if (crossGlow) {
        tl.fromTo(
          crossGlow,
          { opacity: 0.2, scale: 0.85 },
          { opacity: 0.72, scale: 1.05, duration: 1.1, ease: 'sine.out' },
          0
        );
      }

      if (crest) {
        tl.fromTo(
          crest,
          { opacity: 0, y: 20, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 1.05, ease: 'expo.out' },
          0.12
        );
      }

      if (dateEl) {
        tl.fromTo(
          dateEl,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.85, ease: 'expo.out' },
          0.38
        );
      }

      // 2. "THE MARRIAGE CEREMONY" display title & gold dividers inside burgundy plaque
      if (headingEl) {
        tl.fromTo(
          headingEl,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.95, ease: 'expo.out' },
          0.56
        );
      }

      if (dividers.length > 0) {
        tl.fromTo(
          dividers,
          { opacity: 0, scaleX: 0.4 },
          { opacity: 1, scaleX: 1, duration: 0.85, stagger: 0.22, ease: 'power3.out' },
          0.74
        );
      }

      // 3. Marriage Time & Venue blocks
      if (timeBlock) {
        tl.fromTo(
          timeBlock,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          0.95
        );
      }

      if (venueBlock) {
        tl.fromTo(
          venueBlock,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' },
          1.22
        );
      }

      if (actionsBlock) {
        tl.fromTo(
          actionsBlock,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          1.45
        );
      }

      // Subtle Sanctuary Ambient Breathing Loops
      if (crossGlow) {
        gsap.to(crossGlow, {
          opacity: 0.82,
          scale: 1.08,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (candleGlows.length > 0) {
        gsap.to(candleGlows, {
          opacity: 0.65,
          scale: 1.08,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          stagger: 0.45,
          ease: 'sine.inOut',
        });
      }

      if (cornerFlora.length > 0) {
        gsap.to(cornerFlora, {
          y: -3,
          rotation: '+=0.8',
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          stagger: 0.6,
          ease: 'sine.inOut',
        });
      }

      petals.forEach((petal) => {
        const dx = parseFloat(petal.dataset.dx || '16');
        const dy = parseFloat(petal.dataset.dy || '32');
        const rot = parseFloat(petal.dataset.rot || '60');
        const duration = parseFloat(petal.dataset.duration || '6.5');
        const delay = parseFloat(petal.dataset.delay || '0');

        gsap
          .timeline({ repeat: -1, delay })
          .fromTo(
            petal,
            { x: 0, y: 0, rotation: 0, opacity: 0, scale: 0.85 },
            {
              x: dx * 0.45,
              y: dy * 0.45,
              rotation: rot * 0.45,
              opacity: 0.82,
              scale: 1,
              duration: duration * 0.45,
              ease: 'sine.out',
            }
          )
          .to(petal, {
            x: dx,
            y: dy,
            rotation: rot,
            opacity: 0,
            scale: 0.72,
            duration: duration * 0.55,
            ease: 'sine.in',
          });
      });
    }, stage);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="marriage"
      ref={sectionRef}
      aria-label={`Marriage ceremony on ${details.events.marriage.dateLabel} at ${details.marriage.venueName}`}
      className="relative z-[2] w-full scroll-mt-0"
      style={{ marginTop: '-9.0dvh' }}
    >
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden"
        style={{ ...SECTION_BOTTOM_FADE_STYLE, height: '109dvh' }}
      >
        <MarriageAtmosphere
          sanctuaryBgSrc={details.assets.marriageSanctuaryBg}
          sprigSrc={details.assets.marriageSprig}
        />
        <MarriageContent
          copy={details.marriage}
          crestSrc={details.assets.marriageCrest}
        />
      </div>
    </section>
  );
};
