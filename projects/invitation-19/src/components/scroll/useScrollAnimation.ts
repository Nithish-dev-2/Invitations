/**
 * useScrollAnimation.ts
 * GSAP synchronized 5-stage physical parchment-unrolling timeline:
 *  Stage 1 (0.00 - 0.25s): Tactile press compression, medallion shine, tap prompt fades out
 *  Stage 2 (0.25 - 0.80s): Ribbon lower strap releases, lower roller emerges from behind upper roller
 *  Stage 3 (0.80 - 2.40s): Stationary upper roller; progressive parchment reveal synchronized
 *                          with cylindrical lower roller rotation lighting & texture shift
 *  Stage 4 (2.40 - 2.80s): Subtle paper settling + tassel pendulum settle + gold edge gleam
 *  Stage 5 (2.50 - 3.25s): Callback triggers Framer Motion text stagger, then flower shower
 *
 * Uses flow-coupled clip expansion (`parchmentClipRef` height 0 -> natural parchmentH)
 * with lower roller sitting flush right below inside the column — keeping the bottom roller
 * geometrically pinned to the bottom edge on every single frame and shifting subsequent
 * sections downward cleanly.
 */
import { useCallback, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';

export interface ScrollAnimRefs {
  scrollGroupRef: React.RefObject<HTMLDivElement | null>;
  lowerRollerWrapRef: React.RefObject<HTMLDivElement | null>;
  lowerRollerBodyRef: React.RefObject<HTMLDivElement | null>;
  lowerHighlightRef: React.RefObject<HTMLDivElement | null>;
  lowerTexturePatternRef: React.RefObject<SVGPatternElement | null>;
  ribbonLowerWrapRef: React.RefObject<HTMLDivElement | null>;
  medallionRef: React.RefObject<HTMLDivElement | null>;
  tasselLeftRef: React.RefObject<HTMLDivElement | null>;
  tasselRightRef: React.RefObject<HTMLDivElement | null>;
  parchmentClipRef: React.RefObject<HTMLDivElement | null>;
  parchmentBodyRef: React.RefObject<HTMLDivElement | null>;
  edgeGlintRef: React.RefObject<HTMLDivElement | null>;
  tapPromptRef: React.RefObject<HTMLDivElement | null>;
}

interface UseScrollAnimationCallbacks {
  onRevealContent: () => void;
  onComplete: () => void;
}

export function useScrollAnimation(
  refs: ScrollAnimRefs,
  callbacks: UseScrollAnimationCallbacks
) {
  const ctxRef = useRef<gsap.Context | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    return () => {
      ctxRef.current?.revert();
      tlRef.current?.kill();
    };
  }, []);

  const playOpenAnimation = useCallback(() => {
    const {
      scrollGroupRef,
      lowerRollerWrapRef,
      lowerRollerBodyRef,
      lowerHighlightRef,
      lowerTexturePatternRef,
      ribbonLowerWrapRef,
      medallionRef,
      tasselLeftRef,
      tasselRightRef,
      parchmentClipRef,
      parchmentBodyRef,
      edgeGlintRef,
      tapPromptRef,
    } = refs;

    if (
      !scrollGroupRef.current ||
      !lowerRollerWrapRef.current ||
      !parchmentClipRef.current ||
      !parchmentBodyRef.current
    ) {
      return;
    }

    const fullHeight = parchmentBodyRef.current.scrollHeight;

    if (prefersReducedMotion()) {
      gsap.set(tapPromptRef.current, { autoAlpha: 0, display: 'none' });
      gsap.set(ribbonLowerWrapRef.current, { autoAlpha: 0, height: 0, marginTop: 0 });
      gsap.set(lowerRollerWrapRef.current, { marginTop: -4 });
      gsap.set(parchmentClipRef.current, { height: 'auto' });
      callbacks.onRevealContent();
      window.setTimeout(() => callbacks.onComplete(), 300);
      return;
    }

    ctxRef.current = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Hand off responsive sizing cleanly once unrolled
          if (parchmentClipRef.current) {
            parchmentClipRef.current.style.height = 'auto';
          }
          if (lowerRollerWrapRef.current) {
            lowerRollerWrapRef.current.style.willChange = 'auto';
          }
          callbacks.onComplete();
        },
      });
      tlRef.current = tl;

      /* ── Stage 1: Tactile tap response & prompt fade (0.00 - 0.25s) ───── */
      tl.to(scrollGroupRef.current, {
        scale: 0.978,
        duration: 0.1,
        ease: 'power2.in',
        transformOrigin: '50% 45%',
      })
        .to(scrollGroupRef.current, {
          scale: 1,
          duration: 0.16,
          ease: 'power2.out',
        })
        .to(
          medallionRef.current,
          {
            scale: 1.07,
            duration: 0.14,
            ease: 'power1.out',
          },
          0.04
        )
        .to(
          medallionRef.current,
          {
            scale: 1,
            duration: 0.2,
            ease: 'power2.inOut',
          },
          0.18
        )
        .to(
          tapPromptRef.current,
          {
            autoAlpha: 0,
            y: -8,
            duration: 0.22,
            ease: 'power2.in',
          },
          0.02
        )
        .to(
          tasselLeftRef.current,
          {
            rotation: -13,
            duration: 0.22,
            ease: 'power2.out',
            transformOrigin: '50% 0%',
          },
          0.05
        )
        .to(
          tasselRightRef.current,
          {
            rotation: 13,
            duration: 0.22,
            ease: 'power2.out',
            transformOrigin: '50% 0%',
          },
          0.05
        );

      /* ── Stage 2: Maroon ribbon release & lower roller emerges (0.25 - 0.80s) ─ */
      tl.to(
        ribbonLowerWrapRef.current,
        {
          scaleY: 0.2,
          autoAlpha: 0,
          y: 6,
          duration: 0.36,
          ease: 'power2.inOut',
        },
        0.26
      )
        .to(
          lowerRollerWrapRef.current,
          {
            marginTop: -6, // Lower roller emerges visibly out from beneath upper roller
            duration: 0.5,
            ease: 'power2.inOut',
          },
          0.28
        )
        .to(
          tasselLeftRef.current,
          {
            rotation: 6,
            duration: 0.45,
            ease: 'power1.inOut',
            transformOrigin: '50% 0%',
          },
          0.32
        )
        .to(
          tasselRightRef.current,
          {
            rotation: -6,
            duration: 0.45,
            ease: 'power1.inOut',
            transformOrigin: '50% 0%',
          },
          0.32
        );

      /* ── Stage 3: Physical parchment unrolling (0.80 - 2.40s) ────────── */
      tl.to(
        parchmentClipRef.current,
        {
          height: fullHeight,
          duration: 1.58,
          ease: 'power2.inOut',
        },
        0.8
      )
        // Lower roller sits directly under parchmentClipRef — marginTop settles seamlessly
        .to(
          lowerRollerWrapRef.current,
          {
            marginTop: -4,
            duration: 1.58,
            ease: 'power2.inOut',
          },
          0.8
        )
        // Cylindrical rotation simulation: sheen sweep & woven texture coordinate drift
        .to(
          lowerHighlightRef.current,
          {
            xPercent: 220,
            duration: 1.58,
            ease: 'power1.inOut',
          },
          0.8
        )
        // Cylindrical surface texture coordinate drift
        .to(
          lowerTexturePatternRef.current,
          {
            attr: { y: 42 },
            duration: 1.58,
            ease: 'none',
          },
          0.8
        )
        // Subtle inward wrap shading without distorting end-cap seam alignment
        .to(
          lowerRollerBodyRef.current,
          {
            scaleY: 0.97,
            duration: 1.58,
            ease: 'power2.out',
            transformOrigin: '50% 50%',
          },
          0.8
        )
        // Gentle tassel trail movement during descent
        .to(
          tasselLeftRef.current,
          {
            rotation: -3,
            duration: 0.75,
            ease: 'sine.inOut',
            transformOrigin: '50% 0%',
          },
          0.95
        )
        .to(
          tasselRightRef.current,
          {
            rotation: 3,
            duration: 0.75,
            ease: 'sine.inOut',
            transformOrigin: '50% 0%',
          },
          0.95
        );

      /* ── Stage 4: Subtle tension settle & gold edge gleam (2.40 - 2.80s) ── */
      tl.to(
        lowerRollerWrapRef.current,
        {
          y: 3.5,
          duration: 0.14,
          ease: 'power2.in',
        },
        2.38
      )
        .to(
          lowerRollerWrapRef.current,
          {
            y: 0,
            duration: 0.34,
            ease: 'elastic.out(1.2, 0.55)',
          },
          2.52
        )
        .to(
          [tasselLeftRef.current, tasselRightRef.current],
          {
            rotation: 0,
            duration: 0.45,
            ease: 'elastic.out(1, 0.5)',
            transformOrigin: '50% 0%',
          },
          2.4
        )
        .to(
          edgeGlintRef.current,
          {
            opacity: 0.65,
            duration: 0.25,
            ease: 'power1.out',
          },
          2.42
        )
        .to(
          edgeGlintRef.current,
          {
            opacity: 0,
            duration: 0.55,
            ease: 'power1.inOut',
          },
          2.68
        );

      /* ── Stage 5: Hand off to Framer Motion staggered invitation content ─ */
      tl.call(
        () => {
          callbacks.onRevealContent();
        },
        [],
        2.45
      );
      // Trigger celebratory flower shower smoothly as text entrance settles (~2.85s)
      tl.to({}, { duration: 0.15 }, 2.7);
    });
  }, [refs, callbacks]);

  return { playOpenAnimation };
}
