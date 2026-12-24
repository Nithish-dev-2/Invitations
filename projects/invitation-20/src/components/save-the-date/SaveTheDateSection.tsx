import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { CourtyardBackdrop } from './CourtyardBackdrop';
import { SaveTheDateHeader } from './SaveTheDateHeader';
import { SaveTheDateSchedule } from './SaveTheDateSchedule';

interface SaveTheDateSectionProps {
  details: WeddingDetails;
}

/**
 * SaveTheDateSection.tsx
 * Composes the Golden South Indian Wedding Evening scene with:
 * - Sacred maroon lotus & "WE ARE GETTING MARRIED"
 * - Hanging parchment scroll banner ("Save the Date" + red blossom vine)
 * - Subtitle, date/time schedule, ornate Mayor Ramanathan Chettiar Hall plaque
 * - Working "Add to Calendar" (.ics) & "View on Map" buttons
 */
export const SaveTheDateSection: React.FC<SaveTheDateSectionProps> = ({ details }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    if (prefersReducedMotion()) {
      const els = stage.querySelectorAll<HTMLElement>(
        '[data-std-lotus], [data-std-eyebrow], [data-std-heading], [data-std-vine], [data-std-subtitle], [data-std-flower-div], [data-std-row], [data-std-plaque], [data-std-actions]'
      );
      gsap.set(els, { opacity: 1, y: 0, scale: 1, scaleX: 1, clearProps: 'clipPath' });
      return;
    }

    const ctx = gsap.context(() => {
      const lotus = stage.querySelector<HTMLElement>('[data-std-lotus]');
      const eyebrow = stage.querySelector<HTMLElement>('[data-std-eyebrow]');
      const heading = stage.querySelector<HTMLElement>('[data-std-heading]');
      const vine = stage.querySelector<SVGElement>('[data-std-vine]');
      const subtitle = stage.querySelector<HTMLElement>('[data-std-subtitle]');
      const flowerDiv = stage.querySelector<HTMLElement>('[data-std-flower-div]');
      const rows = stage.querySelectorAll<HTMLElement>('[data-std-row]');
      const plaque = stage.querySelector<HTMLElement>('[data-std-plaque]');
      const actions = stage.querySelector<HTMLElement>('[data-std-actions]');
      const sunGlow = stage.querySelector<HTMLElement>('[data-std-sun]');
      const particles = stage.querySelectorAll<HTMLElement>('[data-std-particle]');

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: stage,
          start: 'top 84%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      if (lotus) {
        tl.fromTo(lotus, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, 0);
      }
      if (eyebrow) {
        tl.fromTo(eyebrow, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.65 }, 0.12);
      }
      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 8, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.95,
            ease: 'power2.out',
            clearProps: 'clipPath',
          },
          0.26
        );
      }
      if (vine) {
        tl.fromTo(
          vine,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.6)' },
          0.52
        );
      }
      if (subtitle) {
        tl.fromTo(subtitle, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.65 }, 0.56);
      }
      if (flowerDiv) {
        tl.fromTo(flowerDiv, { opacity: 0, scaleX: 0.4 }, { opacity: 1, scaleX: 1, duration: 0.6 }, 0.68);
      }
      if (rows.length) {
        tl.fromTo(rows, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.1 }, 0.78);
      }
      if (plaque) {
        tl.fromTo(
          plaque,
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' },
          0.96
        );
      }
      if (actions) {
        tl.fromTo(actions, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.62 }, 1.12);
      }

      // Ambient golden sunset horizon warmth pulse
      if (sunGlow) {
        gsap.to(sunGlow, {
          scale: 1.12,
          opacity: 0.9,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Ambient floating golden dust motes & jasmine petals
      particles.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 10);
        const dy = Number(el.dataset.dy ?? 30);
        const rot = Number(el.dataset.rot ?? 40);
        const duration = Number(el.dataset.duration ?? 6);
        const delay = Number(el.dataset.delay ?? 0);

        const loop = gsap.timeline({ repeat: -1, delay });
        loop
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, rotation: 0, scale: 0.75 },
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
            scale: 0.78,
            duration: duration * 0.55,
            ease: 'sine.in',
          });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Save the Date"
      className="relative z-20 -mt-px w-full overflow-hidden bg-[#0a3714]"
    >
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden bg-[#0a3714]"
      >
        <CourtyardBackdrop bgSrc={details.assets.courtyardBg} />

        <SaveTheDateHeader
          eyebrow={details.saveTheDate.eyebrow}
          heading={details.saveTheDate.heading}
        />

        <SaveTheDateSchedule
          subtitleLines={details.saveTheDate.subtitleLines}
          weekday={details.saveTheDate.weekday}
          fullDateLabel={details.saveTheDate.fullDateLabel}
          timeLabel={details.saveTheDate.timeLabel}
          venueLines={details.saveTheDate.venueLines}
          venueCity={details.saveTheDate.venueCity}
          buttonLabel={details.saveTheDate.buttonLabel}
          savedLabel={details.saveTheDate.savedLabel}
          mapButtonLabel={details.saveTheDate.mapButtonLabel}
          mapUrl={details.saveTheDate.mapUrl}
          calendarTitle={details.saveTheDate.calendarTitle}
          calendarDescription={details.saveTheDate.calendarDescription}
          calendarLocation={details.saveTheDate.calendarLocation}
          calendarStart={details.saveTheDate.calendarStart}
          calendarEnd={details.saveTheDate.calendarEnd}
        />
      </div>
    </section>
  );
};
