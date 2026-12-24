import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { SECTION_BOTTOM_FADE_STYLE } from '../common/ScrollNextMedallion';
import { ArchAtmosphere } from './ArchAtmosphere';
import { FamiliesBlessingContent } from './FamiliesBlessingContent';

interface OurFamiliesSectionProps {
  details: WeddingDetails;
  onActiveInViewChange?: (inView: boolean) => void;
}

/**
 * OurFamiliesSection.tsx
 * Section 3: Parents' Blessing & Families Honor Scroll (~3.1s ScrollTrigger Choreography):
 *  - Positioned beneath Hero's feathered bottom edge (-9.5dvh overlap) for zero seam
 *  - Antique gold cross descends cleanly into frame -> "OUR FAMILIES" unfurls
 *  - "Two Families, One Blessing" opens via horizontal sheen + italic quote clarifies
 *  - Groom block (J. Luke Fernando) rises with rose-gold sheen sweep; parents converge around "&"
 *  - Interlocked gold wedding rings slide harmoniously into union
 *  - Bride block (S. Esther Philominal) mirrors reveal; parents converge above closing rule
 *  - Ambient flickering wall lanterns, gentle upper-left foliage sunlight & perimeter petals
 */
export const OurFamiliesSection: React.FC<OurFamiliesSectionProps> = ({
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

    const allRevealEls = stage.querySelectorAll<HTMLElement>(
      '[data-fam-cross], [data-fam-eyebrow], [data-fam-rule-line], [data-fam-rule-gem], [data-fam-heading], [data-fam-quote-line], [data-fam-role], [data-fam-role-line], [data-fam-name], [data-fam-relation], [data-fam-parent], [data-fam-rings-line], [data-fam-ring]'
    );

    if (prefersReducedMotion()) {
      gsap.set(allRevealEls, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        scaleX: 1,
        filter: 'none',
        clipPath: 'none',
      });
      return;
    }

    const ctx = gsap.context(() => {
      const cross = stage.querySelector<HTMLElement>('[data-fam-cross]');
      const eyebrow = stage.querySelector<HTMLElement>('[data-fam-eyebrow]');
      const ruleLines = stage.querySelectorAll<HTMLElement>('[data-fam-rule-line]');
      const ruleGems = stage.querySelectorAll<HTMLElement>('[data-fam-rule-gem]');
      const heading = stage.querySelector<HTMLElement>('[data-fam-heading]');
      const quoteLines = stage.querySelectorAll<HTMLElement>('[data-fam-quote-line]');
      const sheens = stage.querySelectorAll<HTMLElement>('[data-fam-sheen]');

      const groomRole = stage.querySelector<HTMLElement>('[data-fam-role="groom"]');
      const groomLine = stage.querySelector<HTMLElement>('[data-fam-role-line="groom"]');
      const groomName = stage.querySelector<HTMLElement>('[data-fam-name="groom"]');
      const groomRelation = stage.querySelector<HTMLElement>('[data-fam-relation="groom"]');

      const brideRole = stage.querySelector<HTMLElement>('[data-fam-role="bride"]');
      const brideLine = stage.querySelector<HTMLElement>('[data-fam-role-line="bride"]');
      const brideName = stage.querySelector<HTMLElement>('[data-fam-name="bride"]');
      const brideRelation = stage.querySelector<HTMLElement>('[data-fam-relation="bride"]');

      const parentsLeft = stage.querySelectorAll<HTMLElement>('[data-fam-parent="left"]');
      const parentsRight = stage.querySelectorAll<HTMLElement>('[data-fam-parent="right"]');
      const parentsAmp = stage.querySelectorAll<HTMLElement>('[data-fam-parent="amp"]');

      const ringsLines = stage.querySelectorAll<HTMLElement>('[data-fam-rings-line]');
      const ringLeft = stage.querySelector<SVGGElement>('[data-fam-ring="left"]');
      const ringRight = stage.querySelector<SVGGElement>('[data-fam-ring="right"]');

      const lanterns = stage.querySelectorAll<HTMLElement>('[data-fam-lantern]');
      const sunlight = stage.querySelector<HTMLElement>('[data-fam-sunlight]');
      const petals = stage.querySelectorAll<HTMLElement>('[data-fam-petal]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      // 1. Cross, Eyebrow & Upper Rule
      if (cross) {
        tl.fromTo(cross, { opacity: 0, y: -12, scale: 0.86 }, { opacity: 1, y: 0, scale: 1, duration: 0.7 }, 0.05);
      }
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, letterSpacing: '0.38em', clipPath: 'inset(0 45% 0 45%)' },
          {
            opacity: 1,
            letterSpacing: '0.26em',
            clipPath: 'inset(0 0% 0 0%)',
            duration: 0.85,
            clearProps: 'clipPath,letterSpacing',
          },
          0.2
        );
      }
      if (ruleLines.length) {
        tl.fromTo(ruleLines, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.32);
      }
      if (ruleGems.length) {
        tl.fromTo(ruleGems, { scale: 0, opacity: 0, rotation: 0 }, { scale: 1, opacity: 1, rotation: 45, duration: 0.5, stagger: 0.14, ease: 'back.out(2)' }, 0.38);
      }

      // 2. Main Heading + Poetic Blessing Quote
      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 12, clipPath: 'inset(0 50% 0 50%)' },
          { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0%)', duration: 0.95, ease: 'expo.out', clearProps: 'clipPath' },
          0.48
        );
      }
      if (quoteLines.length) {
        tl.fromTo(
          quoteLines,
          { opacity: 0, y: 10, filter: 'blur(3px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75, stagger: 0.14, clearProps: 'filter' },
          0.74
        );
      }

      // 3. Groom Honor Reveal
      if (groomRole) {
        tl.fromTo(groomRole, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.55 }, 0.98);
      }
      if (groomLine) {
        tl.fromTo(groomLine, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.45 }, 1.05);
      }
      if (groomName) {
        tl.fromTo(
          groomName,
          { opacity: 0, y: 14, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.95, ease: 'expo.out', clearProps: 'clipPath' },
          1.12
        );
      }
      if (groomRelation) {
        tl.fromTo(groomRelation, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 1.38);
      }
      if (parentsLeft[0]) {
        tl.fromTo(parentsLeft[0], { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.65 }, 1.48);
      }
      if (parentsAmp[0]) {
        tl.fromTo(parentsAmp[0], { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 1.54);
      }
      if (parentsRight[0]) {
        tl.fromTo(parentsRight[0], { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.65 }, 1.48);
      }

      // 4. Twin Wedding Rings Interlock
      if (ringsLines.length) {
        tl.fromTo(ringsLines, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.65 }, 1.74);
      }
      if (ringLeft) {
        tl.fromTo(ringLeft, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.85, ease: 'back.out(1.5)' }, 1.78);
      }
      if (ringRight) {
        tl.fromTo(ringRight, { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.85, ease: 'back.out(1.5)' }, 1.78);
      }

      // 5. Bride Honor Reveal
      if (brideRole) {
        tl.fromTo(brideRole, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.55 }, 2.04);
      }
      if (brideLine) {
        tl.fromTo(brideLine, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.45 }, 2.1);
      }
      if (brideName) {
        tl.fromTo(
          brideName,
          { opacity: 0, y: 14, clipPath: 'inset(0 0 0 100%)' },
          { opacity: 1, y: 0, clipPath: 'inset(0 0 0 0%)', duration: 0.95, ease: 'expo.out', clearProps: 'clipPath' },
          2.16
        );
      }
      if (brideRelation) {
        tl.fromTo(brideRelation, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 2.42);
      }
      if (parentsLeft[1]) {
        tl.fromTo(parentsLeft[1], { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.65 }, 2.52);
      }
      if (parentsAmp[1]) {
        tl.fromTo(parentsAmp[1], { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 2.58);
      }
      if (parentsRight[1]) {
        tl.fromTo(parentsRight[1], { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.65 }, 2.52);
      }

      // Warm gold sheen pass across Heading, Groom & Bride names
      if (sheens.length) {
        tl.fromTo(
          sheens,
          { opacity: 0, xPercent: -130, skewX: -18 },
          { opacity: 0.85, xPercent: 420, skewX: -18, duration: 1.05, stagger: 0.35, ease: 'power2.inOut' },
          0.95
        );
      }

      // Ambient lantern flickers, gentle sunlight shimmer & drifting perimeter petals
      if (lanterns.length) {
        gsap.to(lanterns, {
          scale: 1.15,
          opacity: 0.88,
          duration: 1.85,
          stagger: 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sunlight) {
        gsap.to(sunlight, {
          opacity: 0.52,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      petals.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 12);
        const dy = Number(el.dataset.dy ?? 36);
        const rot = Number(el.dataset.rot ?? 55);
        const duration = Number(el.dataset.duration ?? 6.5);
        const delay = Number(el.dataset.delay ?? 0);

        gsap
          .timeline({ repeat: -1, delay })
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, rotation: 0, scale: 0.72 },
            {
              opacity: 0.82,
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

  const handleRingCelebrate = () => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    const sheens = stage.querySelectorAll<HTMLElement>('[data-fam-sheen]');
    if (sheens.length) {
      gsap.fromTo(
        sheens,
        { opacity: 0, xPercent: -130, skewX: -18 },
        { opacity: 0.9, xPercent: 420, skewX: -18, duration: 1.0, stagger: 0.16, ease: 'power2.inOut' }
      );
    }
  };

  return (
    <section
      id="our-families"
      ref={sectionRef}
      aria-label={`Our Families and Parents' Blessings for ${details.couple.displayPair}`}
      className="relative z-10 w-full scroll-mt-0"
      style={{ marginTop: '-9.0dvh' }}
    >
      {/* Full 100dvh exposed stage below Hero transition + Hero-style bottom fade into Our Journey */}
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden"
        style={{ ...SECTION_BOTTOM_FADE_STYLE, height: '109dvh' }}
      >
        <ArchAtmosphere bgSrc={details.assets.familiesArchBg} />

        <FamiliesBlessingContent
          copy={details.families}
          groomFullName={details.couple.groomFullName}
          brideFullName={details.couple.brideFullName}
          groomParents={details.parents.groom}
          brideParents={details.parents.bride}
          onRingCelebrate={handleRingCelebrate}
        />
      </div>
    </section>
  );
};
