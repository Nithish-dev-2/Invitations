import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { ThankYouAtmosphere } from './ThankYouAtmosphere';
import { ThankYouContent } from './ThankYouContent';

interface ThankYouSectionProps {
  details: WeddingDetails;
  onActiveInViewChange?: (inView: boolean) => void;
  onBackToTop?: () => void;
  onJumpToSection?: (sectionId: string) => void;
}

/**
 * ThankYouSection.tsx
 * Section 7: Closing Benediction, Gratitude Keepsake & Website Footer (~2.8s ScrollTrigger Choreography):
 *  - Blended smoothly beneath Marriage's warm parchment dissolve (-9.0dvh overlap, 109dvh stage)
 *  - Fine-line golden Christian Cross sketches open -> "WITH GRATEFUL HEARTS" eyebrow
 *  - "Thank You" in Ethereal reveals with sunlit sheen pass
 *  - Heartfelt blessing note, scripture quote, signature & Back-to-Top pill unveil cleanly
 *  - Grounded velvet burgundy bottom footer anchor & drifting floral petals
 */
export const ThankYouSection: React.FC<ThankYouSectionProps> = ({
  details,
  onActiveInViewChange,
  onBackToTop,
  onJumpToSection,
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
          '[data-ty-eyebrow], [data-ty-heading], [data-ty-rule], [data-ty-message], [data-ty-calendar], [data-ty-signoff], [data-ty-footer]'
        ),
        { opacity: 1, y: 0, scale: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const eyebrow = stage.querySelector<HTMLElement>('[data-ty-eyebrow]');
      const heading = stage.querySelector<HTMLElement>('[data-ty-heading]');
      const headingSheen = stage.querySelector<HTMLElement>('[data-ty-heading-sheen]');
      const rules = stage.querySelectorAll<HTMLElement>('[data-ty-rule]');
      const messageBlock = stage.querySelector<HTMLElement>('[data-ty-message]');
      const calendarBlock = stage.querySelector<HTMLElement>('[data-ty-calendar]');
      const signoffBlock = stage.querySelector<HTMLElement>('[data-ty-signoff]');
      const footerBlock = stage.querySelector<HTMLElement>('[data-ty-footer]');
      const sunlight = stage.querySelector<HTMLElement>('[data-ty-sunlight]');
      const floralGlows = stage.querySelectorAll<HTMLElement>('[data-ty-floral-glow]');
      const petals = stage.querySelectorAll<HTMLElement>('[data-ty-petal]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 76%',
          once: true,
        },
      });

      // 1. Eyebrow & signature "Thank You" display reveal
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, letterSpacing: '0.36em', y: 8 },
          { opacity: 1, letterSpacing: '0.26em', y: 0, duration: 0.9, ease: 'power3.out' },
          0.1
        );
      }

      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 18, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 1.05, ease: 'expo.out' },
          0.38
        );
      }

      if (headingSheen) {
        tl.fromTo(
          headingSheen,
          { xPercent: -120, opacity: 0.7 },
          { xPercent: 240, opacity: 0, duration: 1.3, ease: 'sine.inOut' },
          0.65
        );
      }

      if (rules.length > 0) {
        tl.fromTo(
          rules,
          { opacity: 0, scaleX: 0.45 },
          { opacity: 1, scaleX: 1, duration: 0.85, stagger: 0.25, ease: 'power3.out' },
          0.65
        );
      }

      // 3. Gratitude Message, Save the Date Calendar, Signature & Footer
      if (messageBlock) {
        tl.fromTo(
          messageBlock,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          0.85
        );
      }

      if (calendarBlock) {
        tl.fromTo(
          calendarBlock,
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: 'expo.out' },
          1.05
        );
      }

      if (signoffBlock) {
        tl.fromTo(
          signoffBlock,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          1.28
        );
      }

      if (footerBlock) {
        tl.fromTo(
          footerBlock,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' },
          1.45
        );
      }

      // Ambient Foliage Light & Lower Twilight Glows
      if (sunlight) {
        gsap.to(sunlight, {
          opacity: 0.52,
          scale: 1.03,
          duration: 4.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (floralGlows.length > 0) {
        gsap.to(floralGlows, {
          opacity: 0.72,
          scale: 1.08,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          stagger: 0.6,
          ease: 'sine.inOut',
        });
      }

      petals.forEach((petal) => {
        const dx = parseFloat(petal.dataset.dx || '16');
        const dy = parseFloat(petal.dataset.dy || '24');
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
      id="thank-you"
      ref={sectionRef}
      aria-label={`Closing blessing and thank you note from ${details.couple.displayPair}`}
      className="relative z-[1] w-full scroll-mt-0"
      style={{ marginTop: '-9.0dvh' }}
    >
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden"
        style={{ height: '109dvh' }}
      >
        <ThankYouAtmosphere bgSrc={details.assets.thankYouBg} />
        <ThankYouContent
          copy={details.thankYou}
          groomDisplayName={details.couple.groomDisplayName}
          brideDisplayName={details.couple.brideDisplayName}
          onBackToTop={onBackToTop}
          onJumpToSection={onJumpToSection}
        />
      </div>
    </section>
  );
};
