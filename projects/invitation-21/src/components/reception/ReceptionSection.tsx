import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { SECTION_BOTTOM_FADE_STYLE } from '../common/ScrollNextMedallion';
import { ReceptionAtmosphere } from './ReceptionAtmosphere';
import { ReceptionContent } from './ReceptionContent';

interface ReceptionSectionProps {
  details: WeddingDetails;
  onActiveInViewChange?: (inView: boolean) => void;
}

/**
 * ReceptionSection.tsx
 * Section 5: Evening Reception Stationery & Community Hall (~2.8s ScrollTrigger Choreography):
 *  - Blended smoothly beneath Our Journey's feathered parchment bottom (-4.5dvh)
 *  - "AN EVENING OF CELEBRATION" opens cleanly -> "Reception" sweeps open with sunlit sheen
 *  - Italic evening quote sharpens above painted diamond rule
 *  - Tilted wax-sealed card unveils "Feb 7" & "( 7.30 PM to 9.00 PM )" with golden glint
 *  - "Police Community Hall" & full address emerge cleanly above the glowing sketch hall
 *  - Ambient tungsten hall lights, wax-seal ember glow & drifting bougainvillea petals
 */
export const ReceptionSection: React.FC<ReceptionSectionProps> = ({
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
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const revealEls = stage.querySelectorAll<HTMLElement>(
      '[data-rec-eyebrow], [data-rec-heading], [data-rec-sentiment], [data-rec-date], [data-rec-time], [data-rec-venue], [data-rec-address]'
    );

    if (prefersReducedMotion()) {
      gsap.set(revealEls, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'none',
        clipPath: 'none',
      });
      return;
    }

    const ctx = gsap.context(() => {
      const eyebrow = stage.querySelector<HTMLElement>('[data-rec-eyebrow]');
      const heading = stage.querySelector<HTMLElement>('[data-rec-heading]');
      const headingSheen = stage.querySelector<HTMLElement>('[data-rec-heading-sheen]');
      const sentiments = stage.querySelectorAll<HTMLElement>('[data-rec-sentiment]');
      const dateEl = stage.querySelector<HTMLElement>('[data-rec-date]');
      const cardSheen = stage.querySelector<HTMLElement>('[data-rec-card-sheen]');
      const timeEl = stage.querySelector<HTMLElement>('[data-rec-time]');
      const venueEl = stage.querySelector<HTMLElement>('[data-rec-venue]');
      const addressLines = stage.querySelectorAll<HTMLElement>('[data-rec-address]');
      const hallGlows = stage.querySelectorAll<HTMLElement>('[data-rec-hall-glow]');
      const sealGlow = stage.querySelector<HTMLElement>('[data-rec-seal-glow]');
      const sunlight = stage.querySelector<HTMLElement>('[data-rec-sunlight]');
      const petals = stage.querySelectorAll<HTMLElement>('[data-rec-petal]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      // 1. Header Eyebrow & "Reception"
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, letterSpacing: '0.36em', clipPath: 'inset(0 45% 0 45%)' },
          {
            opacity: 1,
            letterSpacing: '0.25em',
            clipPath: 'inset(0 0% 0 0%)',
            duration: 0.78,
            clearProps: 'clipPath,letterSpacing',
          },
          0.08
        );
      }
      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 12, clipPath: 'inset(0 50% 0 50%)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0% 0 0%)',
            duration: 0.92,
            ease: 'expo.out',
            clearProps: 'clipPath',
          },
          0.26
        );
      }
      if (headingSheen) {
        tl.fromTo(
          headingSheen,
          { opacity: 0, xPercent: -130, skewX: -18 },
          { opacity: 0.85, xPercent: 420, skewX: -18, duration: 1.05, ease: 'power2.inOut' },
          0.55
        );
      }

      // 2. Evening Quote
      if (sentiments.length) {
        tl.fromTo(
          sentiments,
          { opacity: 0, y: 9, filter: 'blur(3px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.75,
            stagger: 0.14,
            clearProps: 'filter',
          },
          0.6
        );
      }

      // 3. Wax-Sealed Parchment Date & Time Reveal
      if (dateEl) {
        tl.fromTo(
          dateEl,
          { opacity: 0, scale: 0.92, y: 8, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            clipPath: 'inset(0 0% 0 0%)',
            duration: 0.9,
            ease: 'expo.out',
            clearProps: 'clipPath',
          },
          0.95
        );
      }
      if (cardSheen) {
        tl.fromTo(
          cardSheen,
          { opacity: 0, xPercent: -130, skewX: -18 },
          { opacity: 0.85, xPercent: 420, skewX: -18, duration: 0.98, ease: 'power2.inOut' },
          1.22
        );
      }
      if (timeEl) {
        tl.fromTo(
          timeEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65 },
          1.25
        );
      }

      // 4. Police Community Hall & Address Reveal
      if (venueEl) {
        tl.fromTo(
          venueEl,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'expo.out' },
          1.5
        );
      }
      if (addressLines.length) {
        tl.fromTo(
          addressLines,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          1.72
        );
      }

      // Ambient illuminated hall windows, wax seal glow, sunlight breath & drifting petals
      if (hallGlows.length) {
        gsap.to(hallGlows, {
          scale: 1.12,
          opacity: 0.85,
          duration: 2.4,
          stagger: 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sealGlow) {
        gsap.to(sealGlow, {
          scale: 1.18,
          opacity: 0.75,
          duration: 2.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sunlight) {
        gsap.to(sunlight, {
          opacity: 0.56,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      petals.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 14);
        const dy = Number(el.dataset.dy ?? 34);
        const rot = Number(el.dataset.rot ?? 55);
        const duration = Number(el.dataset.duration ?? 6.5);
        const delay = Number(el.dataset.delay ?? 0);

        gsap
          .timeline({ repeat: -1, delay })
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, rotation: 0, scale: 0.72 },
            {
              opacity: 0.84,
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

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reception"
      ref={sectionRef}
      aria-label={`Reception details on ${details.reception.dateLabel} at ${details.reception.venueName}`}
      className="relative z-[3] w-full scroll-mt-0"
      style={{ marginTop: '-9.0dvh' }}
    >
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden"
        style={{ ...SECTION_BOTTOM_FADE_STYLE, height: '109dvh' }}
      >
        <ReceptionAtmosphere bgSrc={details.assets.receptionBg} />
        <ReceptionContent copy={details.reception} />
      </div>
    </section>
  );
};
