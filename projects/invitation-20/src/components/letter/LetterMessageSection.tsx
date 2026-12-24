import React, { useCallback, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { LetterSceneBackdrop } from './LetterSceneBackdrop';
import { LetterPostcardContent } from './LetterPostcardContent';

interface LetterMessageSectionProps {
  details: WeddingDetails;
}

/**
 * LetterMessageSection.tsx
 * Post-Hero Vintage Invitation Letter Section:
 * - Phase 1: Golden-hour sunbeam sweep + circular Indian Post cancellation stamp press
 * - Phase 2: "TO OUR DEAREST" + blooming "Family & Friends" salutation + top diamond divider glint
 * - Phase 3: Sequential quill-nib guided handwriting reveal across all 5 invitation lines
 * - Phase 4: Couple signature sweep ("Karthik & Meera") + bottom floral knot & jasmine gleam
 * - Ambient: Dual-harmonic oil lamp flicker, postbox envelope pulse, doorway glow & drifting petals
 * - Interactive: Tapping the tilted parchment card replays the handwritten shimmer smoothly
 */
export const LetterMessageSection: React.FC<LetterMessageSectionProps> = ({ details }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const replayRef = useRef<(() => void) | null>(null);

  const handleReplay = useCallback(() => {
    replayRef.current?.();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    if (prefersReducedMotion()) {
      const visibleEls = stage.querySelectorAll<HTMLElement>(
        '[data-letter-eyebrow], [data-letter-title-part], [data-letter-line-ink], [data-letter-names]'
      );
      const fxEls = stage.querySelectorAll<HTMLElement>(
        '[data-letter-quill-dot], [data-letter-sign-quill], [data-letter-line-sheen], [data-letter-postmark-ring], [data-letter-postmark-glow], [data-letter-sunbeam], [data-letter-divider-glint]'
      );
      gsap.set(stage, { opacity: 1, y: 0 });
      gsap.set(visibleEls, { opacity: 1, y: 0, scale: 1, rotation: 0, clearProps: 'clipPath,letterSpacing' });
      gsap.set(fxEls, { opacity: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const eyebrow = stage.querySelector<HTMLElement>('[data-letter-eyebrow]');
      const titleParts = stage.querySelectorAll<HTMLElement>('[data-letter-title-part]');
      const lineNodes = stage.querySelectorAll<HTMLElement>('[data-letter-line]');
      const names = stage.querySelector<HTMLElement>('[data-letter-names]');
      const signQuill = stage.querySelector<HTMLElement>('[data-letter-sign-quill]');

      const sunbeam = stage.querySelector<HTMLElement>('[data-letter-sunbeam]');
      const postmarkRing = stage.querySelector<HTMLElement>('[data-letter-postmark-ring]');
      const postmarkGlow = stage.querySelector<HTMLElement>('[data-letter-postmark-glow]');
      const postboxGlow = stage.querySelector<HTMLElement>('[data-letter-postbox-glow]');
      const topOrnament = stage.querySelector<HTMLElement>('[data-letter-top-ornament]');
      const botOrnament = stage.querySelector<HTMLElement>('[data-letter-bot-ornament]');
      const jasmineGleam = stage.querySelector<HTMLElement>('[data-letter-jasmine-gleam]');
      const divider1Glint = stage.querySelector<HTMLElement>('[data-letter-divider-glint="1"]');
      const divider2Glint = stage.querySelector<HTMLElement>('[data-letter-divider-glint="2"]');

      const lampFlame = stage.querySelector<HTMLElement>('[data-letter-lamp]');
      const lampCore = stage.querySelector<HTMLElement>('[data-letter-lamp-core]');
      const porchGlow = stage.querySelector<HTMLElement>('[data-letter-porch]');
      const particles = stage.querySelectorAll<HTMLElement>('[data-letter-particle]');

      // Gentle entrance settle keeping background imagery at full natural brightness
      gsap.fromTo(
        stage,
        { y: 10 },
        {
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );

      // Helper to pulse decorative divider light from center diamond outward
      const addDividerGlint = (tl: gsap.core.Timeline, el: HTMLElement | null, at: number) => {
        if (!el) return;
        tl.fromTo(
          el,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.88, duration: 0.45, ease: 'power2.out' },
          at
        ).to(el, { opacity: 0, duration: 0.42, ease: 'sine.out' }, at + 0.34);
      };

      // Main choreographed postcard dispatch & quill-writing timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: stage,
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      // Phase 1: Golden sunbeam + postal stamp seal impression + postbox slot glow
      if (sunbeam) {
        tl.fromTo(
          sunbeam,
          { xPercent: -45, opacity: 0 },
          {
            keyframes: [
              { opacity: 0.82, duration: 0.7 },
              { xPercent: 185, opacity: 0.72, duration: 1.5, ease: 'sine.inOut' },
              { opacity: 0, duration: 0.45 },
            ],
          },
          0
        );
      }

      if (postmarkRing) {
        tl.fromTo(
          postmarkRing,
          { scale: 1.42, rotation: -18, opacity: 0 },
          {
            keyframes: [
              { scale: 0.94, rotation: 0, opacity: 0.88, duration: 0.28, ease: 'power3.in' },
              { scale: 1.18, opacity: 0.45, duration: 0.45, ease: 'power2.out' },
              { scale: 1.32, opacity: 0, duration: 0.4, ease: 'sine.out' },
            ],
          },
          0.08
        );
      }

      if (postmarkGlow) {
        tl.fromTo(
          postmarkGlow,
          { scale: 0.6, opacity: 0 },
          {
            keyframes: [
              { scale: 1.12, opacity: 0.78, duration: 0.42 },
              { scale: 1, opacity: 0, duration: 0.65 },
            ],
          },
          0.1
        );
      }

      if (postboxGlow) {
        tl.fromTo(
          postboxGlow,
          { scale: 0.82, opacity: 0 },
          {
            keyframes: [
              { scale: 1.08, opacity: 0.8, duration: 0.5 },
              { scale: 1, opacity: 0.24, duration: 0.65 },
            ],
          },
          0.05
        );
      }

      if (topOrnament) {
        tl.fromTo(
          topOrnament,
          { scale: 0.45, opacity: 0 },
          {
            keyframes: [
              { scale: 1.16, opacity: 0.84, duration: 0.48, ease: 'back.out(1.6)' },
              { scale: 0.95, opacity: 0.18, duration: 0.55 },
            ],
          },
          0.14
        );
      }

      // Phase 2: Salutation header bloom
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 8, letterSpacing: '0.32em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.23em',
            duration: 0.64,
            ease: 'power3.out',
            clearProps: 'letterSpacing',
          },
          0.24
        );
      }

      if (titleParts.length) {
        tl.fromTo(
          titleParts,
          { opacity: 0, y: 11, scale: 0.9, rotation: -1.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.56,
            stagger: 0.14,
            ease: 'back.out(1.45)',
          },
          0.46
        );
      }

      addDividerGlint(tl, divider1Glint, 0.86);

      // Phase 3: Quill-guided line-by-line writing choreography
      const writingStart = 1.0;
      const lineStep = 0.52;

      lineNodes.forEach((lineEl, index) => {
        const ink = lineEl.querySelector<HTMLElement>('[data-letter-line-ink]');
        const sheen = lineEl.querySelector<HTMLElement>('[data-letter-line-sheen]');
        const quillDot = lineEl.querySelector<HTMLElement>('[data-letter-quill-dot]');
        const at = writingStart + index * lineStep;

        if (ink) {
          tl.fromTo(
            ink,
            { opacity: 0.15, clipPath: 'inset(0 100% 0 0)', y: 2 },
            {
              opacity: 1,
              clipPath: 'inset(0 0% 0 0)',
              y: 0,
              duration: 0.48,
              ease: 'power1.inOut',
              clearProps: 'clipPath',
            },
            at
          );
        }

        if (sheen) {
          tl.fromTo(
            sheen,
            { left: '-12%', opacity: 0 },
            {
              keyframes: [
                { opacity: 0.72, duration: 0.12 },
                { left: '96%', opacity: 0.6, duration: 0.36, ease: 'sine.inOut' },
                { opacity: 0, duration: 0.1 },
              ],
            },
            at
          );
        }

        if (quillDot) {
          tl.set(
            quillDot,
            { left: '0%', top: '52%', xPercent: -50, yPercent: -50, opacity: 0, scale: 0.35 },
            at
          )
            .to(quillDot, { opacity: 0.96, scale: 1.15, duration: 0.06, ease: 'power1.out' }, at)
            .to(
              quillDot,
              {
                left: '100%',
                keyframes: [
                  { y: -1.5, duration: 0.11 },
                  { y: 1.5, duration: 0.11 },
                  { y: -1.2, duration: 0.11 },
                  { y: 0, duration: 0.11 },
                ],
                duration: 0.44,
                ease: 'power1.inOut',
              },
              at + 0.02
            )
            .to(
              quillDot,
              { opacity: 0, scale: 0.25, duration: 0.08, ease: 'power1.in' },
              at + 0.44
            );
        }
      });

      const signatureBase = writingStart + Math.max(0, lineNodes.length) * lineStep - 0.04;
      addDividerGlint(tl, divider2Glint, signatureBase - 0.12);

      // Phase 4: Couple signature quill flourish + bottom lotus & jasmine gleam
      if (names) {
        tl.fromTo(
          names,
          { opacity: 0.1, y: 6, scale: 0.96, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.74,
            ease: 'power2.inOut',
            clearProps: 'clipPath',
          },
          signatureBase + 0.04
        );
      }

      if (signQuill) {
        tl.set(
          signQuill,
          { left: '0%', top: '52%', xPercent: -50, yPercent: -50, opacity: 0, scale: 0.4 },
          signatureBase + 0.04
        )
          .to(signQuill, { opacity: 0.98, scale: 1.2, duration: 0.08 }, signatureBase + 0.04)
          .to(
            signQuill,
            {
              left: '100%',
              keyframes: [
                { y: -2, duration: 0.18 },
                { y: 2, duration: 0.18 },
                { y: -1.5, duration: 0.16 },
                { y: 0, duration: 0.16 },
              ],
              duration: 0.68,
              ease: 'power2.inOut',
            },
            signatureBase + 0.06
          )
          .to(
            signQuill,
            { opacity: 0, scale: 0.25, duration: 0.12 },
            signatureBase + 0.7
          );
      }

      if (botOrnament) {
        tl.fromTo(
          botOrnament,
          { scale: 0.4, opacity: 0 },
          {
            keyframes: [
              { scale: 1.24, opacity: 0.88, duration: 0.44, ease: 'back.out(1.7)' },
              { scale: 0.96, opacity: 0.2, duration: 0.65 },
            ],
          },
          signatureBase + 0.64
        );
      }

      if (jasmineGleam) {
        tl.fromTo(
          jasmineGleam,
          { scale: 0.5, opacity: 0 },
          {
            keyframes: [
              { scale: 1.18, opacity: 0.78, duration: 0.48 },
              { scale: 1, opacity: 0.14, duration: 0.7 },
            ],
          },
          signatureBase + 0.7
        );
      }

      // Continuous ambient golden-hour paper sheen & postbox breath (paused until entrance & during replay)
      const sunLoop = sunbeam
        ? gsap.timeline({ repeat: -1, repeatDelay: 7.5, delay: 1.8, paused: true })
        : null;
      if (sunLoop && sunbeam) {
        sunLoop.fromTo(
          sunbeam,
          { xPercent: -45, opacity: 0 },
          {
            keyframes: [
              { opacity: 0.34, duration: 1.2 },
              { xPercent: 185, opacity: 0.28, duration: 2.6, ease: 'sine.inOut' },
              { opacity: 0, duration: 0.9 },
            ],
          }
        );
      }

      const postboxBreath = postboxGlow
        ? gsap.to(postboxGlow, {
            opacity: 0.44,
            scale: 1.07,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            paused: true,
          })
        : null;

      tl.eventCallback('onStart', () => {
        sunLoop?.pause(0);
        postboxBreath?.pause();
      });
      tl.eventCallback('onComplete', () => {
        sunLoop?.restart(true);
        postboxBreath?.restart();
      });

      replayRef.current = () => {
        sunLoop?.pause(0);
        postboxBreath?.pause();
        tl.restart();
      };

      // Ambient dual-harmonic kuthuvilakku oil lamp flame + doorway warmth
      if (lampFlame) {
        gsap.to(lampFlame, {
          scale: 1.15,
          opacity: 0.9,
          duration: 1.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (lampCore) {
        gsap.to(lampCore, {
          scale: 1.22,
          y: -1.5,
          opacity: 0.96,
          duration: 0.92,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.25,
        });
      }
      if (porchGlow) {
        gsap.to(porchGlow, {
          scale: 1.08,
          opacity: 0.88,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.4,
        });
      }

      // Ambient drifting jasmine & rose petals + golden motes
      particles.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 10);
        const dy = Number(el.dataset.dy ?? 32);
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
    }, section);

    return () => {
      replayRef.current = null;
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Invitation Letter to Family and Friends"
      className="relative -mt-[2px] w-full overflow-hidden bg-[#11370b]"
    >
      <div
        ref={stageRef}
        style={{
          background:
            'linear-gradient(to bottom, #11370b 0%, #0e3810 4%, #0b3813 10%, #0a3714 100%)',
        }}
        className="section-stage relative overflow-hidden"
      >
        <LetterSceneBackdrop bgSrc={details.assets.letterBg} />

        <LetterPostcardContent
          eyebrow={details.letter.eyebrow}
          titlePrimary={details.letter.titlePrimary}
          titleJoiner={details.letter.titleJoiner}
          titleSecondary={details.letter.titleSecondary}
          messageLines={details.letter.messageLines}
          groomName={details.groomName}
          brideName={details.brideName}
          onReplay={handleReplay}
        />
      </div>
    </section>
  );
};
