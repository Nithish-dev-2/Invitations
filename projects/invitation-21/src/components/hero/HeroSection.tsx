import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import {
  SECTION_BOTTOM_FADE_STYLE,
  ScrollNextMedallion,
} from '../common/ScrollNextMedallion';
import { ChapelAtmosphere } from './ChapelAtmosphere';
import { HeroTypography } from './HeroTypography';

interface HeroSectionProps {
  details: WeddingDetails;
  isRevealed: boolean;
  onScrollNext?: () => void;
}

/**
 * HeroSection.tsx
 * Sacred Bougainvillea Chapel Sanctuary Hero (~3.5s multi-layered reveal):
 *  1. Golden sanctuary dawn expands from the lit chapel altar cross as camera pulls back smoothly
 *  2. Magenta bougainvillea bracts & white lilies shower gently down through the archway
 *  3. Line-drawn SVG Christian Cross sketches cleanly stroke-by-stroke onto the sunset sky
 *  4. "TOGETHER WITH / OUR FAMILIES" unfolds via iris aperture with tracking settle
 *  5. "WE JOYFULLY INVITE YOU / TO THE CELEBRATION OF OUR" clarifies from soft focus
 *  6. "Luke Fernando & Esther Philominal" in Ethereal glide open with converging directional sweeps
 *     and sunlit letterpress sheen ribbons
 *  7. Continuous lantern glow, gentle swaying light cones, stained-glass breath & ambient motes
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  details,
  isRevealed,
  onScrollNext,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Stage pre-reveal state cleanly until wax seal unseals
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || isRevealed) return;

    const targets = stage.querySelectorAll<HTMLElement>(
      '[data-hero-families-line], [data-hero-invite-line], [data-hero-name-reveal], [data-hero-amp]'
    );
    gsap.set(targets, { opacity: 0 });
  }, [isRevealed]);

  // Execute bespoke Sacred Sanctuary & Ethereal Reveal choreography
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || !isRevealed) return;

    const allTargets = stage.querySelectorAll<HTMLElement>(
      '[data-hero-families-line], [data-hero-invite-line], [data-hero-name-reveal], [data-hero-amp], [data-hero-sunbeam]'
    );

    if (prefersReducedMotion()) {
      gsap.set(allTargets, {
        opacity: 1,
        y: 0,
        scale: 1,
        scaleX: 1,
        filter: 'none',
        clipPath: 'none',
      });
      stage
        .querySelectorAll<SVGPathElement>('[data-hero-cross-v], [data-hero-cross-h]')
        .forEach((p) => gsap.set(p, { strokeDashoffset: 0, opacity: 1 }));
      return;
    }

    let cleanupParallax: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const scene = stage.querySelector<HTMLElement>('[data-hero-scene]');
      const copyLayer = stage.querySelector<HTMLElement>('[data-hero-copy]');
      const dawn = stage.querySelector<HTMLElement>('[data-hero-dawn]');
      const sunbeam = stage.querySelector<HTMLElement>('[data-hero-sunbeam]');
      const crossV = stage.querySelectorAll<SVGPathElement>('[data-hero-cross-v]');
      const crossH = stage.querySelectorAll<SVGPathElement>('[data-hero-cross-h]');
      const familyLines = stage.querySelectorAll<HTMLElement>('[data-hero-families-line]');
      const inviteLines = stage.querySelectorAll<HTMLElement>('[data-hero-invite-line]');
      const groomNameReveal = stage.querySelector<HTMLElement>('[data-hero-name-reveal="groom"]');
      const brideNameReveal = stage.querySelector<HTMLElement>('[data-hero-name-reveal="bride"]');
      const groomSheen = stage.querySelector<HTMLElement>('[data-hero-name-sheen="groom"]');
      const brideSheen = stage.querySelector<HTMLElement>('[data-hero-name-sheen="bride"]');
      const amp = stage.querySelector<HTMLElement>('[data-hero-amp]');
      const showerPetals = stage.querySelectorAll<HTMLElement>('[data-shower-petal]');
      const lanternFlames = stage.querySelectorAll<HTMLElement>('[data-lantern-flame]');
      const lanternSways = stage.querySelectorAll<HTMLElement>('[data-lantern-sway]');
      const stainedGlass = stage.querySelectorAll<HTMLElement>('[data-stained-glass]');
      const altarGlow = stage.querySelector<HTMLElement>('[data-altar-glow]');
      const motes = stage.querySelectorAll<HTMLElement>('[data-hero-mote]');

      // Prepare SVG cross paths for clean stroke-by-stroke sketching
      [...crossV, ...crossH].forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Sanctuary camera eases back from chapel altar cross as golden dawn clears (0.0s - 2.3s)
      if (scene) {
        tl.fromTo(
          scene,
          { scale: 1.09, transformOrigin: '66.4% 58.2%' },
          { scale: 1, duration: 2.35, ease: 'power2.out' },
          0
        );
      }
      if (dawn) {
        tl.fromTo(
          dawn,
          { opacity: 0.9, scale: 0.3 },
          { opacity: 0, scale: 1.45, duration: 1.9, ease: 'power2.out' },
          0
        );
      }
      if (sunbeam) {
        tl.fromTo(
          sunbeam,
          { opacity: 0 },
          { opacity: 0.88, duration: 1.8, ease: 'sine.inOut' },
          0.35
        );
      }

      // 2. Joyful magenta bougainvillea & white lily shower gently fluttering downward (0.18s - 3.0s)
      showerPetals.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 18);
        const dy = Number(el.dataset.dy ?? 230);
        const rot = Number(el.dataset.rot ?? 120);
        const delay = Number(el.dataset.delay ?? 0.25);

        tl.fromTo(
          el,
          { autoAlpha: 0, x: 0, y: 0, rotation: 0, scale: 0.7 },
          {
            autoAlpha: 0.95,
            x: dx * 0.45,
            y: dy * 0.4,
            rotation: rot * 0.45,
            scale: 1,
            duration: 1.0,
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
            scale: 0.8,
            duration: 1.4,
            ease: 'sine.in',
          },
          delay + 0.92
        );
      });

      // 3. Sacred Christian Cross sketches cleanly stroke-by-stroke (0.45s - 1.3s)
      if (crossV.length) {
        tl.to(
          crossV,
          { strokeDashoffset: 0, duration: 0.65, stagger: 0.08, ease: 'power2.inOut' },
          0.45
        );
      }
      if (crossH.length) {
        tl.to(
          crossH,
          { strokeDashoffset: 0, duration: 0.55, stagger: 0.08, ease: 'power2.inOut' },
          0.72
        );
      }

      // 4. "TOGETHER WITH / OUR FAMILIES" opens through iris clip + letter-spacing settle (0.88s - 1.65s)
      if (familyLines.length) {
        tl.fromTo(
          familyLines,
          {
            opacity: 0,
            y: 8,
            letterSpacing: '0.29em',
            clipPath: 'inset(0 50% 0 50%)',
          },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.18em',
            clipPath: 'inset(0 0% 0 0%)',
            duration: 0.88,
            stagger: 0.14,
            ease: 'power2.out',
            clearProps: 'clipPath,letterSpacing',
          },
          0.88
        );
      }

      // 5. "WE JOYFULLY INVITE YOU" clarifies from soft focus (1.25s - 2.05s)
      if (inviteLines.length) {
        tl.fromTo(
          inviteLines,
          { opacity: 0, y: 10, filter: 'blur(4px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            stagger: 0.16,
            ease: 'power3.out',
            clearProps: 'filter',
          },
          1.36
        );
      }

      // 6. Couple Names Reveal: Converging Ethereal Sweeps + Sunlit Gold Shimmer (1.68s - 3.25s)
      if (groomNameReveal) {
        tl.fromTo(
          groomNameReveal,
          { opacity: 0, x: -16, y: 10, scale: 0.96, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.15,
            ease: 'expo.out',
            clearProps: 'clipPath',
          },
          1.72
        );
      }
      if (groomSheen) {
        tl.fromTo(
          groomSheen,
          { opacity: 0, xPercent: -130, skewX: -18 },
          { opacity: 0.9, xPercent: 420, skewX: -18, duration: 1.15, ease: 'power2.inOut' },
          2.05
        );
      }

      if (amp) {
        tl.fromTo(
          amp,
          { opacity: 0, scale: 0.25, rotation: -16 },
          { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(2.1)' },
          2.04
        );
      }

      if (brideNameReveal) {
        tl.fromTo(
          brideNameReveal,
          { opacity: 0, x: 16, y: 10, scale: 0.96, clipPath: 'inset(0 0 0 100%)' },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            clipPath: 'inset(0 0 0 0%)',
            duration: 1.15,
            ease: 'expo.out',
            clearProps: 'clipPath',
          },
          2.22
        );
      }
      if (brideSheen) {
        tl.fromTo(
          brideSheen,
          { opacity: 0, xPercent: -130, skewX: -18 },
          { opacity: 0.9, xPercent: 420, skewX: -18, duration: 1.15, ease: 'power2.inOut' },
          2.55
        );
      }

      // Ambient A: Living hanging archway lanterns, sway & sanctuary stained-glass warmth
      if (lanternFlames.length) {
        gsap.to(lanternFlames, {
          scale: 1.16,
          opacity: 0.92,
          duration: 1.75,
          stagger: 0.32,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (lanternSways.length) {
        gsap.fromTo(
          lanternSways,
          { rotation: -1.8 },
          {
            rotation: 1.8,
            duration: 3.4,
            stagger: 0.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }
      if (stainedGlass.length) {
        gsap.to(stainedGlass, {
          opacity: 0.64,
          scale: 1.08,
          duration: 3.1,
          stagger: 0.55,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (altarGlow) {
        gsap.to(altarGlow, {
          scale: 1.1,
          opacity: 0.88,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Ambient B: Floating bougainvillea petals, lilies & sunset motes
      motes.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 12);
        const dy = Number(el.dataset.dy ?? 38);
        const rot = Number(el.dataset.rot ?? 50);
        const duration = Number(el.dataset.duration ?? 6.2);
        const delay = Number(el.dataset.delay ?? 0);

        gsap
          .timeline({ repeat: -1, delay: delay + 1.4 })
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, rotation: 0, scale: 0.72 },
            {
              opacity: 0.86,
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

      // Ambient C: Subtle fine-pointer desktop depth parallax between chapel courtyard & sky calligraphy
      if (scene && copyLayer && window.matchMedia('(pointer: fine)').matches) {
        const xScene = gsap.quickTo(scene, 'x', { duration: 0.75, ease: 'power2.out' });
        const yScene = gsap.quickTo(scene, 'y', { duration: 0.75, ease: 'power2.out' });
        const xCopy = gsap.quickTo(copyLayer, 'x', { duration: 0.75, ease: 'power2.out' });
        const yCopy = gsap.quickTo(copyLayer, 'y', { duration: 0.75, ease: 'power2.out' });

        const onPointerMove = (ev: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
          xScene(nx * -3.0);
          yScene(ny * -2.2);
          xCopy(nx * 1.4);
          yCopy(ny * 1.1);
        };

        const onPointerLeave = () => {
          xScene(0);
          yScene(0);
          xCopy(0);
          yCopy(0);
        };

        section.addEventListener('pointermove', onPointerMove);
        section.addEventListener('pointerleave', onPointerLeave);
        cleanupParallax = () => {
          section.removeEventListener('pointermove', onPointerMove);
          section.removeEventListener('pointerleave', onPointerLeave);
        };
      }
    }, stage);

    return () => {
      cleanupParallax?.();
      ctx.revert();
    };
  }, [isRevealed]);

  // Subtle celebratory shimmer re-trigger when guest taps the chapel sanctuary
  const handleSanctuaryBless = () => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    const sheens = stage.querySelectorAll<HTMLElement>('[data-hero-name-sheen]');
    if (sheens.length) {
      gsap.fromTo(
        sheens,
        { opacity: 0, xPercent: -130, skewX: -18 },
        { opacity: 0.9, xPercent: 420, skewX: -18, duration: 1.05, stagger: 0.14, ease: 'power2.inOut' }
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label={`Hero celebration for ${details.couple.displayPair}`}
      className="relative z-20 w-full"
    >
      {/* Masked 100dvh Hero stage fading seamlessly across bottom edge into Section 3 */}
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden"
        style={SECTION_BOTTOM_FADE_STYLE}
      >
        <ChapelAtmosphere
          bgSrc={details.assets.heroChapelBg}
          onSanctuaryBless={handleSanctuaryBless}
        />

        <HeroTypography
          groomDisplayName={details.couple.groomDisplayName}
          brideDisplayName={details.couple.brideDisplayName}
          copy={details.hero}
        />
      </div>

      {/* Ivory & antique-gold scroll medallion anchored cleanly at the blended seam */}
      <ScrollNextMedallion
        ariaLabel="Scroll to Our Families section"
        onClick={onScrollNext}
      />
    </section>
  );
};
