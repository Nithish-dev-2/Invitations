import React, { useCallback, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { ThankYouBackdrop } from './ThankYouBackdrop';
import { ThankYouContent } from './ThankYouContent';

interface ThankYouSectionProps {
  details: WeddingDetails;
  onActiveInViewChange?: (inView: boolean) => void;
}

/**
 * ThankYouSection.tsx
 * Final Closing Hero Section ("Starlight Send-Off & Living Village Dusk"):
 * - Scroll-scrubbed gentle camera ease & crescent moonlight awakening
 * - Calligraphic "Thank You" reveal with golden sheen + staggered verse lines + crimson signoff
 * - Built-in endless-knot Kolam bloom & horizontal golden wing sweep
 * - Dual-harmonic porch bulb, kuthuvilakku & agal diya flames + floor kolam shimmer
 * - Nostalgic Ambassador tail-light double-blink with wet-road reflections, horn acoustic ripples,
 *   twinkling stars, and drifting jasmine/rose petals
 * - Interactive car tap triggers celebratory double tail-light flash + petal/starburst shower
 */
export const ThankYouSection: React.FC<ThankYouSectionProps> = ({
  details,
  onActiveInViewChange,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const celebrateRef = useRef<(() => void) | null>(null);

  const handleCelebrate = useCallback(() => {
    celebrateRef.current?.();
  }, []);

  // Track visibility so wide-desktop ambient side margins shift smoothly into dusk twilight
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !onActiveInViewChange) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onActiveInViewChange(entry.isIntersecting);
      },
      { threshold: 0.22 }
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      onActiveInViewChange(false);
    };
  }, [onActiveInViewChange]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    if (prefersReducedMotion()) {
      const visibleEls = stage.querySelectorAll<HTMLElement>(
        '[data-ty-heading], [data-ty-line], [data-ty-signoff], [data-ty-closing]'
      );
      const stars = stage.querySelectorAll<HTMLElement>('[data-ty-star]');
      gsap.set(visibleEls, {
        opacity: 1,
        y: 0,
        scale: 1,
        clearProps: 'clipPath,filter,letterSpacing',
      });
      gsap.set(stars, { opacity: 0.72, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const scene = stage.querySelector<HTMLElement>('[data-ty-scene]');
      const heading = stage.querySelector<HTMLElement>('[data-ty-heading]');
      const headingSheen = stage.querySelector<HTMLElement>('[data-ty-heading-sheen]');
      const lines = stage.querySelectorAll<HTMLElement>('[data-ty-line]');
      const signoff = stage.querySelector<HTMLElement>('[data-ty-signoff]');
      const knotAura = stage.querySelector<HTMLElement>('[data-ty-knot-aura]');
      const knotWings = stage.querySelector<HTMLElement>('[data-ty-knot-wings]');
      const closing = stage.querySelector<HTMLElement>('[data-ty-closing]');
      const footerGlint = stage.querySelector<HTMLElement>('[data-ty-footer-glint]');

      const moonHalo = stage.querySelector<HTMLElement>('[data-ty-moon-halo]');
      const stars = stage.querySelectorAll<HTMLElement>('[data-ty-star]');
      const porchBulb = stage.querySelector<HTMLElement>('[data-ty-porch-bulb]');
      const kuthuFlame = stage.querySelector<HTMLElement>('[data-ty-kuthu-flame]');
      const diyaFlame = stage.querySelector<HTMLElement>('[data-ty-diya-flame]');
      const kolamGlow = stage.querySelector<HTMLElement>('[data-ty-kolam-glow]');
      const tailLeft = stage.querySelector<HTMLElement>('[data-ty-tail-left]');
      const tailRight = stage.querySelector<HTMLElement>('[data-ty-tail-right]');
      const roadReflect = stage.querySelectorAll<HTMLElement>('[data-ty-road-reflect]');
      const kmGlow = stage.querySelector<HTMLElement>('[data-ty-km-glow]');
      const hornWaves = stage.querySelectorAll<HTMLElement>('[data-ty-horn-wave]');
      const particles = stage.querySelectorAll<HTMLElement>('[data-ty-particle]');
      const burstPetals = stage.querySelectorAll<HTMLElement>('[data-ty-burst-petal]');

      // Scroll-scrubbed gentle camera ease centering the garlanded Ambassador on arrival
      if (scene) {
        gsap.fromTo(
          scene,
          { scale: 1.045, transformOrigin: '68% 68%' },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top 95%',
              end: 'center center',
              scrub: 1.1,
            },
          }
        );
      }

      // Reusable celebratory Ambassador car double-blink + horn wave + petal/starburst sequence
      const playCarCelebration = (includePetals: boolean) => {
        const tailTargets = [tailLeft, tailRight].filter(Boolean) as HTMLElement[];
        gsap.killTweensOf([
          ...tailTargets,
          ...Array.from(roadReflect),
          ...(kmGlow ? [kmGlow] : []),
          ...Array.from(hornWaves),
          ...Array.from(burstPetals),
        ]);

        const carTl = gsap.timeline();

        // Double tail-light blink + synchronized wet-road ruby reflection pulse
        if (tailTargets.length) {
          carTl
            .to(tailTargets, { opacity: 1, scale: 1.32, duration: 0.14, ease: 'power2.out' }, 0)
            .to(tailTargets, { opacity: 0.45, scale: 0.96, duration: 0.14, ease: 'power1.in' }, 0.15)
            .to(tailTargets, { opacity: 1, scale: 1.38, duration: 0.15, ease: 'power2.out' }, 0.31)
            .to(tailTargets, { opacity: 0.62, scale: 1, duration: 0.55, ease: 'sine.out' }, 0.48);
        }

        if (roadReflect.length) {
          carTl
            .to(roadReflect, { opacity: 0.92, scaleY: 1.14, duration: 0.14 }, 0)
            .to(roadReflect, { opacity: 0.38, scaleY: 1, duration: 0.14 }, 0.15)
            .to(roadReflect, { opacity: 0.95, scaleY: 1.16, duration: 0.15 }, 0.31)
            .to(roadReflect, { opacity: 0.48, scaleY: 1, duration: 0.55 }, 0.48);
        }

        if (kmGlow) {
          carTl
            .to(kmGlow, { opacity: 0.88, scale: 1.18, duration: 0.36, ease: 'power2.out' }, 0.06)
            .to(kmGlow, { opacity: 0.38, scale: 1, duration: 0.72, ease: 'sine.out' }, 0.45);
        }

        // Gentle nadaswaram horn acoustic arcs rippling out from the village loudspeaker pole
        if (hornWaves.length) {
          carTl.fromTo(
            hornWaves,
            { scale: 0.35, opacity: 0 },
            {
              keyframes: [
                { opacity: 0.34, duration: 0.22 },
                { scale: 1.9, opacity: 0, duration: 0.75, ease: 'sine.out' },
              ],
              stagger: 0.2,
            },
            0.08
          );
        }

        if (includePetals && burstPetals.length) {
          burstPetals.forEach((el) => {
            const dx = Number(el.dataset.dx ?? 40);
            const dy = Number(el.dataset.dy ?? -80);
            const rot = Number(el.dataset.rot ?? 120);
            const delay = Number(el.dataset.delay ?? 0);

            carTl
              .fromTo(
                el,
                { autoAlpha: 0, x: 0, y: 0, rotation: 0, scale: 0.45 },
                {
                  autoAlpha: 0.96,
                  x: dx * 0.45,
                  y: dy * 0.52,
                  rotation: rot * 0.45,
                  scale: 1.05,
                  duration: 0.46,
                  ease: 'power2.out',
                },
                delay
              )
              .to(
                el,
                {
                  autoAlpha: 0,
                  x: dx,
                  y: dy,
                  rotation: rot,
                  scale: 0.72,
                  duration: 0.78,
                  ease: 'sine.in',
                },
                delay + 0.44
              );
          });
        }
      };

      celebrateRef.current = () => playCarCelebration(true);

      // Main choreographed reveal timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: stage,
          start: 'top 84%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      // 1. Calligraphic "Thank You" stroke reveal + warm golden sweep
      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 12, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.08,
            ease: 'power2.out',
            clearProps: 'clipPath',
          },
          0.08
        );
      }
      if (headingSheen) {
        tl.fromTo(
          headingSheen,
          { xPercent: -90, opacity: 0 },
          {
            keyframes: [
              { opacity: 0.8, duration: 0.25 },
              { xPercent: 340, opacity: 0, duration: 0.95, ease: 'sine.inOut' },
            ],
          },
          0.55
        );
      }

      // 2. Poetic stanzas glide in smoothly line by line
      if (lines.length) {
        tl.fromTo(
          lines,
          { opacity: 0, y: 12, filter: 'blur(3px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.68,
            stagger: 0.14,
            ease: 'power2.out',
            clearProps: 'filter',
          },
          0.48
        );
      }

      // 3. Crimson signature + endless-knot golden bloom
      if (signoff) {
        tl.fromTo(
          signoff,
          { opacity: 0, y: 10, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: 'power2.out' },
          1.22
        );
      }
      if (knotAura) {
        tl.fromTo(
          knotAura,
          { scale: 0.4, opacity: 0 },
          {
            keyframes: [
              { scale: 1.25, opacity: 0.85, duration: 0.45, ease: 'back.out(1.6)' },
              { scale: 1, opacity: 0.18, duration: 0.65 },
            ],
          },
          1.42
        );
      }
      if (knotWings) {
        tl.fromTo(
          knotWings,
          { scaleX: 0, opacity: 0 },
          {
            keyframes: [
              { scaleX: 1, opacity: 0.85, duration: 0.48, ease: 'power2.out' },
              { opacity: 0, duration: 0.45, ease: 'sine.out' },
            ],
          },
          1.48
        );
      }

      // 4 & 5. Lower twilight scene timeline: Ambassador tail-light welcome double-flash,
      // petal celebration & "See you at the wedding" footer reveal right as car enters viewport
      const footerTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: stage,
          start: 'center 85%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
      footerTl.call(() => playCarCelebration(true), [], 0.12);

      if (closing) {
        footerTl.fromTo(
          closing,
          { opacity: 0, y: 14, letterSpacing: '0.07em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.01em',
            duration: 0.85,
            ease: 'power3.out',
          },
          0.35
        );
      }
      if (footerGlint) {
        footerTl.fromTo(
          footerGlint,
          { scaleX: 0, opacity: 0 },
          {
            keyframes: [
              { scaleX: 1, opacity: 0.9, duration: 0.55, ease: 'power2.out' },
              { opacity: 0.14, duration: 0.75, ease: 'sine.out' },
            ],
          },
          0.62
        );
      }

      // Ambient Loop A: Crescent Moon halo
      if (moonHalo) {
        gsap.to(moonHalo, {
          scale: 1.14,
          opacity: 0.88,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Ambient Loop B: Twinkling night sky stars
      stars.forEach((star) => {
        const duration = Number(star.dataset.duration ?? 3);
        const delay = Number(star.dataset.delay ?? 0);
        gsap.fromTo(
          star,
          { opacity: 0.22, scale: 0.72 },
          {
            opacity: 0.95,
            scale: 1.18,
            duration,
            delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      });

      // Ambient Loop C: Porch tungsten bulb, kuthuvilakku, roadside agal diya & kolam flicker
      if (porchBulb) {
        gsap.to(porchBulb, {
          scale: 1.1,
          opacity: 0.86,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (kuthuFlame) {
        gsap.to(kuthuFlame, {
          scale: 1.18,
          y: -1.2,
          opacity: 0.92,
          duration: 1.45,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (diyaFlame) {
        gsap.to(diyaFlame, {
          scale: 1.2,
          y: -1.5,
          opacity: 0.95,
          duration: 1.15,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.35,
        });
      }
      if (kolamGlow) {
        gsap.to(kolamGlow, {
          opacity: 0.85,
          scale: 1.05,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Ambient Loop D: Gentle breathing warmth on KM crest & wet-road tail-light reflections
      if (kmGlow) {
        gsap.to(kmGlow, {
          opacity: 0.56,
          scale: 1.07,
          duration: 3.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 2.2,
        });
      }
      if (roadReflect.length) {
        gsap.to(roadReflect, {
          opacity: 0.62,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 2.4,
        });
      }

      // Ambient Loop E: Dusk fireflies & drifting jasmine/rose petals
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
    }, section);

    return () => {
      celebrateRef.current = null;
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Thank You Wedding Closing Section"
      className="relative z-20 -mt-px w-full overflow-hidden bg-[#221914]"
    >
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden bg-[#f4ba77]"
      >
        <ThankYouBackdrop bgSrc={details.assets.thankYouBg} />

        <ThankYouContent
          heading={details.thankYou.heading}
          stanzaOne={details.thankYou.stanzaOne}
          stanzaTwo={details.thankYou.stanzaTwo}
          signOffPrefix={details.thankYou.signOffPrefix}
          groomName={details.groomName}
          brideName={details.brideName}
          closingLines={details.thankYou.closingLines}
          onCelebrate={handleCelebrate}
        />
      </div>
    </section>
  );
};
