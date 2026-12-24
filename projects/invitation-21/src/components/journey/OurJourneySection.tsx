import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { SECTION_BOTTOM_FADE_STYLE } from '../common/ScrollNextMedallion';
import { StoryAtmosphere } from './StoryAtmosphere';
import { StoryContent } from './StoryContent';

interface OurJourneySectionProps {
  details: WeddingDetails;
  onActiveInViewChange?: (inView: boolean) => void;
}

/**
 * OurJourneySection.tsx
 * Section 4: "Our Journey — A Story of Us" (~3.2s ScrollTrigger Storytelling):
 *  - Blended smoothly beneath Our Families bottom fade (-4.5dvh)
 *  - Sunburst Cross & radiating golden rays sketch live -> "OUR JOURNEY" & diamond rule
 *  - "A Story of Us" sweeps open with sunlit gold sheen; 3-line grace quote clarifies
 *  - Serpentine gold-linked card track sweeps downward cleanly through Diamond 1 -> Chapter 01 ->
 *    Diamond 2 -> Chapter 02 -> Diamond 3 -> Chapter 03 with alternating directional card reveals
 *  - Breathing foliage morning light dapple & drifting magenta bougainvillea petals
 */
export const OurJourneySection: React.FC<OurJourneySectionProps> = ({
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
      '[data-story-eyebrow], [data-story-rule-line], [data-story-rule-gem], [data-story-heading], [data-story-subtitle], [data-story-badge], [data-story-card], [data-story-diamond-gleam]'
    );

    if (prefersReducedMotion()) {
      gsap.set(revealEls, {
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
      const eyebrow = stage.querySelector<HTMLElement>('[data-story-eyebrow]');
      const ruleLines = stage.querySelectorAll<HTMLElement>('[data-story-rule-line]');
      const ruleGem = stage.querySelector<HTMLElement>('[data-story-rule-gem]');
      const heading = stage.querySelector<HTMLElement>('[data-story-heading]');
      const headingSheen = stage.querySelector<HTMLElement>('[data-story-heading-sheen]');
      const subtitles = stage.querySelectorAll<HTMLElement>('[data-story-subtitle]');
      const badges = stage.querySelectorAll<HTMLElement>('[data-story-badge]');
      const cards = stage.querySelectorAll<HTMLElement>('[data-story-card]');
      const cardSheens = stage.querySelectorAll<HTMLElement>('[data-story-card-sheen]');
      const diamonds = stage.querySelectorAll<HTMLElement>('[data-story-diamond-gleam]');
      const sunlight = stage.querySelector<HTMLElement>('[data-story-sunlight]');
      const petals = stage.querySelectorAll<HTMLElement>('[data-story-petal]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      // 1. Eyebrow, Rule & "A Story of Us" + Subtitles
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, letterSpacing: '0.38em', clipPath: 'inset(0 45% 0 45%)' },
          {
            opacity: 1,
            letterSpacing: '0.26em',
            clipPath: 'inset(0 0% 0 0%)',
            duration: 0.78,
            clearProps: 'clipPath,letterSpacing',
          },
          0.36
        );
      }
      if (ruleLines.length) {
        tl.fromTo(ruleLines, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.6 }, 0.52);
      }
      if (ruleGem) {
        tl.fromTo(ruleGem, { scale: 0, opacity: 0, rotation: 0 }, { scale: 1, opacity: 1, rotation: 45, duration: 0.45, ease: 'back.out(2)' }, 0.58);
      }
      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 12, clipPath: 'inset(0 50% 0 50%)' },
          { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0%)', duration: 0.9, ease: 'expo.out', clearProps: 'clipPath' },
          0.66
        );
      }
      if (headingSheen) {
        tl.fromTo(
          headingSheen,
          { opacity: 0, xPercent: -130, skewX: -18 },
          { opacity: 0.85, xPercent: 420, skewX: -18, duration: 1.05, ease: 'power2.inOut' },
          0.95
        );
      }
      if (subtitles.length) {
        tl.fromTo(
          subtitles,
          { opacity: 0, y: 8, filter: 'blur(3px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, stagger: 0.12, clearProps: 'filter' },
          0.92
        );
      }

      // 3. Alternating Staggered Reveal for Ribbon Chapter Tabs & Pill Capsules
      cards.forEach((card, i) => {
        const startAt = 1.15 + i * 0.42;
        const badge = badges[i];
        if (badge) {
          tl.fromTo(
            badge,
            { opacity: 0, y: 6, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' },
            startAt
          );
        }
        const fromX = card.dataset.side === 'right' ? 16 : -16;
        tl.fromTo(
          card,
          { opacity: 0, x: fromX, y: 8 },
          { opacity: 1, x: 0, y: 0, duration: 0.72, ease: 'power3.out' },
          startAt + 0.08
        );
        const sheen = cardSheens[i];
        if (sheen) {
          tl.fromTo(
            sheen,
            { opacity: 0, xPercent: -130, skewX: -18 },
            { opacity: 0.82, xPercent: 420, skewX: -18, duration: 0.95, ease: 'power2.inOut' },
            startAt + 0.25
          );
        }
      });

      // Warm gold medallion glints gently bloom along ribbon reveal
      diamonds.forEach((gleam, i) => {
        const gleamTime = 1.08 + i * 0.42;
        tl.fromTo(
          gleam,
          { opacity: 0, scale: 0.6 },
          { opacity: 0.82, scale: 1.08, duration: 0.45, ease: 'sine.out' },
          gleamTime
        ).to(
          gleam,
          { opacity: 0.35, scale: 0.95, duration: 0.6, ease: 'sine.inOut' },
          gleamTime + 0.45
        );
      });

      // Ambient gentle sunlight breath, coin twinkle & floating bougainvillea petals
      if (sunlight) {
        gsap.to(sunlight, {
          opacity: 0.58,
          duration: 3.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (diamonds.length) {
        gsap.to(diamonds, {
          opacity: 0.72,
          scale: 1.06,
          duration: 2.6,
          stagger: 0.65,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 2.8,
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

  const handleCardHighlight = (index: number) => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    const sheen = stage.querySelector<HTMLElement>(`[data-story-card-sheen="${index}"]`);
    if (sheen) {
      gsap.fromTo(
        sheen,
        { opacity: 0, xPercent: -130, skewX: -18 },
        { opacity: 0.88, xPercent: 420, skewX: -18, duration: 0.95, ease: 'power2.inOut' }
      );
    }
  };

  return (
    <section
      id="our-journey"
      ref={sectionRef}
      aria-label={`Our Journey story for ${details.couple.displayPair}`}
      className="relative z-[5] w-full scroll-mt-0"
      style={{ marginTop: '-9.0dvh' }}
    >
      {/* Stage: Ribbon Timeline Backdrop + Header + 3 Pill Cards */}
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden"
        style={{ ...SECTION_BOTTOM_FADE_STYLE, height: '109dvh' }}
      >
        <StoryAtmosphere bgSrc={details.assets.journeyBg} />

        <StoryContent
          copy={details.journey}
          onCardHighlight={handleCardHighlight}
        />
      </div>
    </section>
  );
};
