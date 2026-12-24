import { useLayoutEffect } from 'react';
import type { MutableRefObject, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cameraFocusToY, measureHeroCameraMetrics } from './heroConfig';

gsap.registerPlugin(ScrollTrigger);

export interface HeroScrollRefs {
  pinTargetRef: RefObject<HTMLDivElement | null>;
  skyScrollRef: RefObject<HTMLDivElement | null>;
  skyDriftRef: RefObject<HTMLDivElement | null>;
  cloudsScrollRef: RefObject<HTMLDivElement | null>;
  cloudsDriftRef: RefObject<HTMLDivElement | null>;
  templeScrollRef: RefObject<HTMLDivElement | null>;
  entranceOverlayRef: RefObject<HTMLDivElement | null>;
  corridorGlowRef: RefObject<HTMLDivElement | null>;
  branchesScrollRef: RefObject<HTMLDivElement | null>;
  branchesSwayRef: RefObject<HTMLDivElement | null>;
  uiScrollRef: RefObject<HTMLDivElement | null>;
  birdRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  scrollHintRef: RefObject<HTMLDivElement | null>;
  transitionVeilRef: RefObject<HTMLDivElement | null>;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function sampleSmoothCurve(points: readonly (readonly [number, number])[], t: number): number {
  if (t <= points[0][0]) return points[0][1];
  const lastIdx = points.length - 1;
  if (t >= points[lastIdx][0]) return points[lastIdx][1];

  let i = 0;
  while (i < lastIdx - 1 && t > points[i + 1][0]) {
    i += 1;
  }

  const [t0, v0] = points[i];
  const [t1, v1] = points[i + 1];
  const h = t1 - t0;
  const u = (t - t0) / h;

  const prev = i > 0 ? points[i - 1] : null;
  const next = i + 2 <= lastIdx ? points[i + 2] : null;

  const d0 = (v1 - v0) / h;
  const m0 = prev ? 0.5 * ((v0 - prev[1]) / (t0 - prev[0]) + d0) : d0;
  const m1 = next ? 0.5 * (d0 + (next[1] - v1) / (next[0] - t1)) : d0;

  const safeM0 =
    d0 === 0
      ? 0
      : Math.sign(d0) === Math.sign(m0)
        ? Math.sign(d0) * Math.min(Math.abs(m0), 2.4 * Math.abs(d0))
        : 0;
  const safeM1 =
    d0 === 0
      ? 0
      : Math.sign(d0) === Math.sign(m1)
        ? Math.sign(d0) * Math.min(Math.abs(m1), 2.4 * Math.abs(d0))
        : 0;

  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;

  return h00 * v0 + h10 * h * safeM0 + h01 * v1 + h11 * h * safeM1;
}

const TEMPLE_SCALE_CURVE = [
  [0.0, 1.0],
  [0.15, 1.03],
  [0.3, 1.13],
  [0.5, 1.32],
  [0.75, 1.92],
  [0.88, 3.15],
  [1.0, 5.15],
] as const;

const TEMPLE_FOCUS_Y_CURVE = [
  [0.0, 0.5],
  [0.15, 0.5],
  [0.3, 0.506],
  [0.5, 0.54],
  [0.75, 0.695],
  [0.88, 0.76],
  [1.0, 0.758],
] as const;

const TEMPLE_OFFSET_RATIO_CURVE = [
  [0.15, 0.37],
  [0.3, 0.19],
  [0.5, 0.0],
  [1.0, 0.0],
] as const;

/**
 * Orchestrates continuous 380dvh GSAP ScrollTrigger camera motion (scrub: 1.25)
 * alongside infinite atmospheric cloud drift, branch sway, and distant birds (no falling petals).
 * Typography stays anchored in the sky plane so the foreground temple physically overlaps and hides it on ascent.
 */
export function useHeroScroll(
  refs: HeroScrollRefs,
  prefersReducedMotion: boolean,
): void {
  useLayoutEffect(() => {
    const pinTarget = refs.pinTargetRef.current;
    const skyScroll = refs.skyScrollRef.current;
    const cloudsScroll = refs.cloudsScrollRef.current;
    const templeScroll = refs.templeScrollRef.current;
    const entranceOverlay = refs.entranceOverlayRef.current;
    const corridorGlow = refs.corridorGlowRef.current;
    const branchesScroll = refs.branchesScrollRef.current;
    const uiScroll = refs.uiScrollRef.current;
    const transitionVeil = refs.transitionVeilRef.current;

    if (
      !pinTarget ||
      !skyScroll ||
      !cloudsScroll ||
      !templeScroll ||
      !entranceOverlay ||
      !branchesScroll ||
      !uiScroll ||
      !transitionVeil
    ) {
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    let metrics = measureHeroCameraMetrics(pinTarget.clientWidth, pinTarget.clientHeight);
    const scrollProxy = { p: 0 };

    const applySceneAtProgress = (rawP: number) => {
      const p = clamp01(rawP);
      const { stageH, topFlushY, templeHiddenY } = metrics;

      // 1. Distant sky (slowest parallax plane)
      const skyScale = 1.0 + 0.13 * smoothstep(0.14, 1.0, p);
      const skyY =
        topFlushY * (1 - smoothstep(0.0, 0.56, p)) -
        stageH * 0.055 * smoothstep(0.22, 0.96, p);
      gsap.set(skyScroll, { y: skyY, scale: skyScale, force3D: true });

      // 2. Lit cumulus clouds (independent atmospheric depth faster than sky)
      const cloudsScale = 1.02 + 0.28 * smoothstep(0.1, 1.0, p);
      const cloudsY =
        topFlushY * (1 - smoothstep(0.0, 0.5, p)) -
        stageH * 0.105 * smoothstep(0.12, 0.92, p);
      gsap.set(cloudsScroll, { y: cloudsY, scale: cloudsScale, force3D: true });

      // 3. Main temple & locked corridor interior
      const tScale = sampleSmoothCurve(TEMPLE_SCALE_CURVE, p);
      const tFocusY = sampleSmoothCurve(TEMPLE_FOCUS_Y_CURVE, p);
      let tY: number;
      if (p < 0.15) {
        const uRise = smoothstep(0.0, 0.15, p);
        const y15 = cameraFocusToY(stageH, sampleSmoothCurve(TEMPLE_SCALE_CURVE, 0.15), 0.5, 0.37);
        tY = templeHiddenY * (1 - uRise) + y15 * uRise;
      } else {
        const offsetRatio = sampleSmoothCurve(TEMPLE_OFFSET_RATIO_CURVE, p);
        tY = cameraFocusToY(stageH, tScale, tFocusY, offsetRatio);
      }
      gsap.set(templeScroll, { y: tY, scale: tScale, force3D: true });

      gsap.set(entranceOverlay, { opacity: smoothstep(0.75, 0.87, p) });
      if (corridorGlow) {
        gsap.set(corridorGlow, { opacity: 0.45 * smoothstep(0.86, 0.98, p) });
      }

      // 4. Upper flowering branches (fastest foreground velocity overhead)
      const branchScale = 1.0 + 0.44 * smoothstep(0.14, 0.58, p);
      const branchY =
        topFlushY -
        stageH * (0.014 * smoothstep(0.04, 0.22, p) + 0.185 * smoothstep(0.22, 0.58, p));
      const branchAlpha = 1 - smoothstep(0.42, 0.56, p);
      gsap.set(branchesScroll, {
        y: branchY,
        scale: branchScale,
        opacity: branchAlpha,
        force3D: true,
      });

      // 5. Couple names stay solid in the sky plane while the temple rises in front to physically overlap Ananya & Karthik,
      //    only fading softly once the broad gopuram shoulder covers the names (p = 0.40..0.51) so side flourishes don't linger
      const uiDriftProgress = smoothstep(0.16, 0.54, p);
      const uiHideProgress = smoothstep(0.4, 0.51, p);
      gsap.set(uiScroll, {
        opacity: 1 - uiHideProgress,
        y: -16 * uiDriftProgress,
        scale: 1 - 0.025 * uiHideProgress,
        force3D: true,
      });

      // 6. Early bottom scroll prompt + final sandstone welcome veil
      if (refs.scrollHintRef.current) {
        gsap.set(refs.scrollHintRef.current, {
          opacity: 1 - smoothstep(0.015, 0.08, p),
          y: -10 * smoothstep(0.015, 0.08, p),
        });
      }

      gsap.set(transitionVeil, { opacity: smoothstep(0.925, 0.995, p) });
    };

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(skyScroll, { y: 0, scale: 1.06, force3D: true });
        gsap.set(cloudsScroll, { y: 0, scale: 1.1, force3D: true });
        gsap.set(templeScroll, {
          y: cameraFocusToY(metrics.stageH, 1.24, 0.52, 0),
          scale: 1.24,
          transformOrigin: '50% 50%',
          force3D: true,
        });
        gsap.set(branchesScroll, { y: metrics.topFlushY, scale: 1, opacity: 0.95 });
        gsap.set(entranceOverlay, { opacity: 0 });
        gsap.set(transitionVeil, { opacity: 0 });
        gsap.set(uiScroll, { opacity: 1, y: 0, scale: 1 });
        if (refs.scrollHintRef.current) gsap.set(refs.scrollHintRef.current, { opacity: 0 });
        return;
      }

      gsap.set([skyScroll, cloudsScroll, templeScroll], {
        transformOrigin: '50% 50%',
        force3D: true,
      });
      gsap.set(branchesScroll, { transformOrigin: '50% 0%', force3D: true });

      if (refs.skyDriftRef.current) {
        gsap.fromTo(
          refs.skyDriftRef.current,
          { x: -16, y: -3, scale: 1.07 },
          {
            x: 16,
            y: 3,
            scale: 1.09,
            duration: 34,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            force3D: true,
          },
        );
      }

      if (refs.cloudsDriftRef.current) {
        gsap.fromTo(
          refs.cloudsDriftRef.current,
          { x: -24, y: 2, scale: 1.06 },
          {
            x: 24,
            y: -3,
            scale: 1.09,
            duration: 26,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            force3D: true,
          },
        );
      }

      refs.birdRefs.current.forEach((birdEl, idx) => {
        if (!birdEl) return;
        const fromRight = idx % 2 === 1;
        const duration = 17 + idx * 2.5;
        gsap
          .timeline({ repeat: -1, delay: idx * 3.4 })
          .set(birdEl, {
            x: fromRight ? 115 : -110,
            y: idx === 0 ? 10 : idx === 1 ? -8 : 6,
            opacity: 0,
            scale: 0.85,
            force3D: true,
          })
          .to(
            birdEl,
            {
              x: fromRight ? -150 : 155,
              y: idx === 0 ? -22 : idx === 1 ? -28 : -16,
              scale: 1.0,
              duration,
              ease: 'sine.inOut',
            },
            0,
          )
          .to(birdEl, { opacity: 0.56, duration: 2.0, ease: 'sine.out' }, 0)
          .to(birdEl, { opacity: 0, duration: 2.4, ease: 'sine.in' }, duration - 2.4);
      });

      if (refs.branchesSwayRef.current) {
        gsap.set(refs.branchesSwayRef.current, { transformOrigin: '50% 0%', force3D: true });
        gsap.fromTo(
          refs.branchesSwayRef.current,
          { rotation: -1.1 },
          {
            rotation: 1.1,
            duration: 5.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }

      applySceneAtProgress(0);

      gsap.to(scrollProxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => applySceneAtProgress(scrollProxy.p),
        scrollTrigger: {
          trigger: pinTarget,
          start: 'top top',
          end: '+=280%',
          pin: true,
          pinSpacing: true,
          scrub: 1.25,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            metrics = measureHeroCameraMetrics(pinTarget.clientWidth, pinTarget.clientHeight);
            applySceneAtProgress(scrollProxy.p);
          },
        },
      });
    }, pinTarget);

    let lastWidth = pinTarget.clientWidth;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const w = pinTarget.clientWidth;
            if (Math.abs(w - lastWidth) > 2) {
              lastWidth = w;
              ScrollTrigger.refresh();
            }
          })
        : null;
    resizeObserver?.observe(pinTarget);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, [prefersReducedMotion, refs]);
}
