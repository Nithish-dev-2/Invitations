import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  computeVenueLayout,
  VENUE_TOUR_ASSETS,
  VENUE_TOUR_CONFIG,
  type VenueArtboardLayout,
} from './venueConfig';

gsap.registerPlugin(ScrollTrigger);

const VENUE_LINE_CLS =
  'm-0 p-0 block absolute whitespace-nowrap leading-none font-[family-name:var(--font-courtyard)] font-normal text-[#082c1d] [-webkit-text-stroke:0.009em_currentColor] [paint-order:stroke_fill] will-change-[transform,opacity] pointer-events-none';
const POND_LINE_CLS =
  'm-0 p-0 block absolute left-0 w-full text-center font-[family-name:var(--font-courtyard)] font-normal not-italic leading-none whitespace-nowrap text-[#0b301f]';
const MAP_BTN_CLS =
  'flex items-center justify-center w-full h-full min-h-[44px] rounded-full bg-[#164426] text-[#fff9e9] font-[family-name:var(--font-courtyard)] font-normal tracking-normal whitespace-nowrap no-underline [-webkit-text-stroke:0.008em_currentColor] [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] transition-[transform,background-color] duration-[180ms] ease-out focus-visible:outline-[3px] focus-visible:outline-[#8c5113] focus-visible:outline-offset-[3px] [&[href]:hover]:bg-[#113a20] [&[href]:active]:bg-[#0c341c] [&[href]:active]:scale-[0.97] aria-disabled:cursor-default';
const FOOT_WASH_CLS =
  'pointer-events-none absolute inset-0 bg-[linear-gradient(transparent,rgba(251,238,216,0.91)_42%,#fbedd6_58%,#ffefd9)] group-data-[landscape=true]:bg-[linear-gradient(to_right,#fcf0dc_0%,#fcf0dc_36%,rgba(252,240,220,0.91)_44%,transparent_64%)]';

interface PondSceneApi {
  duration: number;
  message: string[];
  names: string[];
  environment: (
    ctx: CanvasRenderingContext2D,
    imgs: HTMLImageElement[],
    w: number,
    h: number,
    t: number,
  ) => { ui: number };
  calligraphy: (
    ctx: CanvasRenderingContext2D,
    imgs: HTMLImageElement[],
    w: number,
    h: number,
    t: number,
  ) => void;
  textLayout: (
    w: number,
    h: number,
    t: number,
  ) => Array<{ text: string; x: number; baseline: number; opacity: number; size: number; spacing: number }>;
  water: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;
  step: (a: number, b: number, x: number) => number;
  clamp: (x: number) => number;
}

declare global {
  interface Window {
    PondScene?: PondSceneApi;
  }
}

export interface VenueAndThankYouStageProps {
  triggerSelector: string;
  hostStageRef: React.RefObject<HTMLDivElement | null>;
}

const ASSET_URLS = [
  VENUE_TOUR_ASSETS.mandap,
  VENUE_TOUR_ASSETS.doorway,
  VENUE_TOUR_ASSETS.pond,
  VENUE_TOUR_ASSETS.lettering,
  VENUE_TOUR_ASSETS.lotus,
  VENUE_TOUR_ASSETS.flourish,
] as const;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = async () => {
      try {
        await img.decode();
      } catch {
        // Ignore decode warning when image is already raster-ready
      }
      resolve(img);
    };
    img.onerror = () => reject(new Error(`Unable to load ${src}`));
    img.src = src;
  });
}

function isValidHttpsUrl(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    return u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

const clamp01 = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x);
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const px = (n: number) => `${n.toFixed(2)}px`;

/**
 * Horizontal rightward pan from Celebrations -> Venue -> Doorway pullback -> Sunlit Lotus Pond Thank You.
 * Follows the same trigger-once auto-completion pattern as Welcome (`enter.ts`), Families, and Celebrations:
 *  - p >= 0.03:  Pans rightward automatically (`0% -> -100%`) into settled Venue so guests can read & tap Maps.
 *  - p >= 0.32:  Auto-plays the full PondScene doorway pullback (`0 -> 4090ms`) out to "Thank You / Karthik & Ananya"
 *                without requiring guests to scroll the entire bottom travel.
 *  - Reverse scroll back below `0.18` returns inside to Venue; below `0.015` glides left back to Celebrations.
 */
export const VenueAndThankYouStage: React.FC<VenueAndThankYouStageProps> = ({
  triggerSelector,
  hostStageRef,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const mapsHref = isValidHttpsUrl(VENUE_TOUR_CONFIG.mapsUrl);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const jasmineRef = useRef<HTMLImageElement>(null);
  const emberRef = useRef<HTMLDivElement>(null);
  const venueOverlayRef = useRef<HTMLDivElement>(null);
  const footWashRef = useRef<HTMLDivElement>(null);
  const venueLineRefs = useRef<(HTMLElement | null)[]>([]);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const mapLinkRef = useRef<HTMLAnchorElement>(null);
  const mapArrowRef = useRef<HTMLImageElement>(null);
  const pondOverlayRef = useRef<HTMLDivElement>(null);
  const pondLineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const imgsRef = useRef<HTMLImageElement[] | null>(null);
  const layoutRef = useRef<VenueArtboardLayout | null>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const host = hostStageRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let alive = true;
    const state = {
      panU: 0,
      pondU: 0,
      venueTarget: 'idle' as 'idle' | 'done',
      pondTarget: 'idle' as 'idle' | 'done',
      inVenue: false,
      ambientMs: 0,
      ambientLastTs: 0,
      rafId: 0,
      w: 0,
      h: 0,
    };

    const getPondApi = (): PondSceneApi | undefined => window.PondScene;

    const applyResponsiveLayout = () => {
      const box = (hostStageRef.current ?? stage).getBoundingClientRect();
      const w = Math.max(box.width, 280);
      const h = Math.max(box.height, 420);
      const dpr = Math.min(window.devicePixelRatio || 1, 2.75, 2160 / h);
      state.w = w;
      state.h = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const cs = getComputedStyle(stage);
      const topSafe = parseFloat(cs.getPropertyValue('--vt-top')) || 0;
      const bottomSafe = parseFloat(cs.getPropertyValue('--vt-bottom')) || 0;
      const L = computeVenueLayout(w, h, topSafe, bottomSafe);
      layoutRef.current = L;

      if (venueOverlayRef.current) {
        venueOverlayRef.current.setAttribute('data-landscape', L.landscape ? 'true' : 'false');
      }
      if (footWashRef.current) {
        footWashRef.current.style.opacity = String(L.footerOpacity);
        footWashRef.current.style.top = px(L.footerTop);
      }
      if (emberRef.current) {
        Object.assign(emberRef.current.style, {
          left: px(L.glowLeft),
          top: px(L.glowTop),
          width: px(L.glowWidth),
          height: px(L.glowHeight),
        });
      }
      if (jasmineRef.current) {
        const strandH = h * 1.14;
        Object.assign(jasmineRef.current.style, {
          width: px(strandH / 3),
          height: px(strandH),
          top: px(-0.109 * h),
          left: px(-strandH / 6),
        });
      }

      L.text.forEach((line, idx) => {
        const el = venueLineRefs.current[idx];
        if (!el) return;
        Object.assign(el.style, {
          left: px(line.x),
          top: px(line.y - line.size * 0.837),
          fontSize: px(line.size),
          letterSpacing: `${line.spacing}em`,
        });
      });

      if (mapWrapRef.current && mapLinkRef.current) {
        Object.assign(mapWrapRef.current.style, {
          left: px(L.bx),
          top: px(L.by),
          width: px(L.bw),
          height: px(L.bh),
        });
        Object.assign(mapLinkRef.current.style, {
          fontSize: px(Math.min(w * 0.054, L.bw / 7.6, Math.max(16, 43 * L.s))),
          gap: px(Math.max(7, L.s * 20)),
        });
      }
    };

    const renderScene = () => {
      const panU = clamp01(state.panU);
      const pondU = clamp01(state.pondU);
      const currentHost = hostStageRef.current;
      const panActive = panU > 0.0005 || state.venueTarget === 'done';

      state.inVenue = panActive;

      if (currentHost) {
        currentHost.classList.toggle('tw-in-venue', panActive);
        currentHost.style.setProperty('--vt-celeb-x', panActive ? `${(-panU * 100).toFixed(3)}%` : '0%');
      }

      if (!panActive) {
        stage.style.visibility = 'hidden';
        stage.style.pointerEvents = 'none';
        stage.style.transform = 'translate3d(100%, 0, 0)';
        stage.setAttribute('aria-hidden', 'true');
      } else {
        stage.style.visibility = 'visible';
        stage.style.pointerEvents = 'auto';
        stage.style.transform = `translate3d(${((1 - panU) * 100).toFixed(3)}%, 0, 0)`;
        stage.setAttribute('aria-hidden', 'false');
      }

      // Left-edge atmospheric seam dissolves smoothly once the horizontal pan finishes
      if (seamRef.current) {
        const seamFade = panActive ? Math.sin(panU * Math.PI) * 0.88 : 0;
        seamRef.current.style.opacity = seamFade.toFixed(3);
      }

      // Foreground jasmine garland sweeps across the pan boundary with gentle parallax
      if (jasmineRef.current && state.w > 0) {
        if (panActive && panU < 0.995) {
          const jOpacity = Math.sin(panU * Math.PI) * 0.94;
          const jX = state.w * (0.94 - panU * 1.18);
          const jRot = -2.8 + panU * 5.2;
          const jBlur = (1 - panU) * 2.2;
          jasmineRef.current.style.opacity = jOpacity.toFixed(3);
          jasmineRef.current.style.transform = `translate3d(${jX.toFixed(1)}px, 0, 0) rotate(${jRot.toFixed(2)}deg)`;
          jasmineRef.current.style.filter = `blur(${jBlur.toFixed(2)}px)`;
        } else {
          jasmineRef.current.style.opacity = '0';
        }
      }

      // Staggered Venue copy entrance synced smoothly with horizontal pan arrival
      const L = layoutRef.current;
      if (footWashRef.current && L) {
        footWashRef.current.style.opacity = (L.footerOpacity * smoothstep(0.16, 0.86, panU)).toFixed(3);
      }

      venueLineRefs.current.forEach((el, idx) => {
        if (!el) return;
        const start = 0.16 + idx * 0.07;
        const lineT = panU >= 0.98 ? 1 : smoothstep(start, start + 0.34, panU);
        el.style.opacity = lineT.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - lineT) * 12).toFixed(2)}px, 0)`;
      });

      if (mapWrapRef.current) {
        const ctaT = panU >= 0.98 ? 1 : smoothstep(0.48, 0.94, panU);
        mapWrapRef.current.style.opacity = ctaT.toFixed(3);
        mapWrapRef.current.style.transform = `translate3d(0, ${((1 - ctaT) * 14).toFixed(2)}px, 0)`;
      }

      if (mapArrowRef.current) {
        const arrT = panU >= 0.99 ? 1 : smoothstep(0.62, 0.98, panU);
        mapArrowRef.current.style.opacity = arrT.toFixed(3);
        mapArrowRef.current.style.transform = `translate3d(${((-1 + arrT) * 5).toFixed(2)}px, ${((1 - arrT) * 5).toFixed(2)}px, 0)`;
      }

      const api = getPondApi();
      const imgs = imgsRef.current;
      if (!api || !imgs || !L || state.w <= 0 || state.h <= 0) {
        if (venueOverlayRef.current) {
          venueOverlayRef.current.style.opacity = '1';
          const fallbackInteractive = panActive && panU >= 0.85 && pondU < 0.05;
          venueOverlayRef.current.style.pointerEvents = fallbackInteractive ? 'auto' : 'none';
          venueOverlayRef.current.setAttribute('aria-hidden', panActive ? 'false' : 'true');
          if (mapWrapRef.current) {
            mapWrapRef.current.style.pointerEvents = fallbackInteractive ? 'auto' : 'none';
          }
        }
        return;
      }

      const { w, h } = state;
      const t = pondU * api.duration;
      const ambientT = t >= api.duration ? api.duration + state.ambientMs : t;

      ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const P = api.environment(ctx, imgs, w, h, t);
      if (t >= 2040) {
        api.water(ctx, w, h, ambientT);
      }
      if (t >= 1800) {
        api.calligraphy(ctx, imgs, w, h, t);
      }

      if (venueOverlayRef.current) {
        const uiAlpha = P.ui;
        const uiInteractive = panActive && panU >= 0.92 && uiAlpha > 0.45;
        venueOverlayRef.current.style.opacity = uiAlpha.toFixed(3);
        venueOverlayRef.current.style.pointerEvents = uiInteractive ? 'auto' : 'none';
        venueOverlayRef.current.setAttribute('aria-hidden', uiAlpha <= 0.05 || !panActive ? 'true' : 'false');
        if (mapWrapRef.current) {
          mapWrapRef.current.style.pointerEvents = uiInteractive ? 'auto' : 'none';
        }
      }

      if (emberRef.current) {
        emberRef.current.style.visibility = panActive && t < 820 ? 'visible' : 'hidden';
      }

      if (pondOverlayRef.current) {
        pondOverlayRef.current.setAttribute('aria-hidden', panActive && t >= 1800 ? 'false' : 'true');
      }

      const pondLines = api.textLayout(w, h, t);
      pondLines.forEach((line, idx) => {
        const span = pondLineRefs.current[idx];
        if (!span) return;
        Object.assign(span.style, {
          top: px(line.baseline - 0.837 * line.size),
          fontSize: px(line.size),
          letterSpacing: `${line.spacing}em`,
          opacity: line.opacity.toFixed(3),
        });
      });
    };

    const tickAmbient = (now: number) => {
      if (!alive || !state.inVenue || state.pondU < 0.999) {
        state.rafId = 0;
        return;
      }
      if (!document.hidden) {
        if (state.ambientLastTs === 0) state.ambientLastTs = now;
        const dt = Math.min(80, now - state.ambientLastTs);
        state.ambientLastTs = now;
        if (dt >= 32) {
          state.ambientMs += dt;
          renderScene();
        }
      } else {
        state.ambientLastTs = now;
      }
      state.rafId = requestAnimationFrame(tickAmbient);
    };

    const startAmbientLoop = () => {
      if (state.rafId === 0 && state.inVenue && state.pondU >= 0.999) {
        state.ambientLastTs = 0;
        state.rafId = requestAnimationFrame(tickAmbient);
      }
    };

    const stopAmbientLoop = () => {
      if (state.rafId !== 0) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
    };

    const handleVisibility = () => {
      state.ambientLastTs = 0;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const triggerEl = document.querySelector<HTMLElement>(triggerSelector);
      if (!triggerEl) return undefined;

      let panTween: gsap.core.Tween | null = null;
      let pondTween: gsap.core.Tween | null = null;

      const killTweens = () => {
        panTween?.kill();
        panTween = null;
        pondTween?.kill();
        pondTween = null;
      };

      const startPondPullback = () => {
        if (state.pondU >= 0.999) {
          renderScene();
          startAmbientLoop();
          return;
        }
        pondTween?.kill();
        pondTween = gsap.to(state, {
          pondU: 1,
          duration: Math.max(0.45, 3.85 * (1 - state.pondU)),
          ease: 'power1.inOut',
          onUpdate: renderScene,
          onComplete: () => {
            pondTween = null;
            renderScene();
            startAmbientLoop();
          },
        });
      };

      const enterVenue = (thenPullback: boolean) => {
        state.venueTarget = 'done';
        panTween?.kill();
        if (state.panU >= 0.999) {
          panTween = null;
          renderScene();
          if (thenPullback) startPondPullback();
          return;
        }
        const dur = thenPullback
          ? Math.max(0.25, 0.55 * (1 - state.panU))
          : Math.max(0.35, 1.35 * (1 - state.panU));
        panTween = gsap.to(state, {
          panU: 1,
          duration: dur,
          ease: 'power2.inOut',
          onUpdate: renderScene,
          onComplete: () => {
            panTween = null;
            renderScene();
            if (state.pondTarget === 'done') startPondPullback();
          },
        });
      };

      const exitPondToVenue = () => {
        state.pondTarget = 'idle';
        stopAmbientLoop();
        pondTween?.kill();
        if (state.pondU <= 0.001) {
          state.pondU = 0;
          pondTween = null;
          renderScene();
          return;
        }
        pondTween = gsap.to(state, {
          pondU: 0,
          duration: Math.max(0.25, 0.95 * state.pondU),
          ease: 'power2.inOut',
          onUpdate: renderScene,
          onComplete: () => {
            pondTween = null;
            renderScene();
          },
        });
      };

      const glideBackLeft = () => {
        panTween?.kill();
        if (state.panU <= 0.001) {
          state.panU = 0;
          panTween = null;
          renderScene();
          return;
        }
        panTween = gsap.to(state, {
          panU: 0,
          duration: Math.max(0.22, 0.65 * state.panU),
          ease: 'power2.inOut',
          onUpdate: renderScene,
          onComplete: () => {
            panTween = null;
            renderScene();
          },
        });
      };

      const exitVenueToCelebrations = () => {
        state.venueTarget = 'idle';
        state.pondTarget = 'idle';
        stopAmbientLoop();
        pondTween?.kill();
        pondTween = null;
        if (state.pondU > 0.05) {
          pondTween = gsap.to(state, {
            pondU: 0,
            duration: 0.28,
            ease: 'power2.out',
            onUpdate: renderScene,
            onComplete: () => {
              pondTween = null;
              if (state.venueTarget === 'idle') glideBackLeft();
            },
          });
        } else {
          state.pondU = 0;
          glideBackLeft();
        }
      };

      const evaluateProgress = (progress: number, allowSnap: boolean) => {
        if (allowSnap && progress >= 0.94 && state.venueTarget === 'idle' && state.pondTarget === 'idle') {
          killTweens();
          state.venueTarget = 'done';
          state.pondTarget = 'done';
          state.panU = 1;
          state.pondU = 1;
          renderScene();
          startAmbientLoop();
          return;
        }

        if (progress >= 0.32) {
          if (state.pondTarget !== 'done') {
            state.pondTarget = 'done';
            if (state.venueTarget !== 'done' || state.panU < 0.96) {
              enterVenue(true);
            } else {
              startPondPullback();
            }
          }
        } else if (progress >= 0.03) {
          if (state.pondTarget === 'done' && progress <= 0.18) {
            exitPondToVenue();
          }
          if (state.venueTarget !== 'done') {
            enterVenue(false);
          }
        } else if (progress <= 0.015) {
          if (state.venueTarget === 'done' || state.pondTarget === 'done') {
            exitVenueToCelebrations();
          }
        }
      };

      const st = ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: (self) => evaluateProgress(self.progress, false),
        onRefresh: (self) => evaluateProgress(self.progress, true),
      });

      evaluateProgress(st.progress, true);

      return () => {
        st.kill();
        killTweens();
        stopAmbientLoop();
        if (hostStageRef.current) {
          hostStageRef.current.classList.remove('tw-in-venue');
          hostStageRef.current.style.removeProperty('--vt-celeb-x');
        }
      };
    });

    applyResponsiveLayout();
    renderScene();

    const ro = new ResizeObserver(() => {
      applyResponsiveLayout();
      renderScene();
    });
    ro.observe(host ?? stage);

    Promise.all([
      ...ASSET_URLS.map(loadImage),
      loadImage(VENUE_TOUR_ASSETS.jasmine).catch(() => null),
      document.fonts?.load('24px "Courtyard Serif"').catch(() => undefined),
      document.fonts?.load('italic 24px "Courtyard Serif"').catch(() => undefined),
    ])
      .then((results) => {
        if (!alive) return;
        imgsRef.current = results.slice(0, ASSET_URLS.length) as HTMLImageElement[];
        renderScene();
        ScrollTrigger.refresh();
      })
      .catch(() => {
        // Fallback smoothly if offline decode fails
      });

    return () => {
      alive = false;
      stopAmbientLoop();
      document.removeEventListener('visibilitychange', handleVisibility);
      ro.disconnect();
      mm.revert();
      if (hostStageRef.current) {
        hostStageRef.current.classList.remove('tw-in-venue');
        hostStageRef.current.style.removeProperty('--vt-celeb-x');
      }
    };
  }, [hostStageRef, prefersReducedMotion, triggerSelector]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={stageRef}
      role="region"
      aria-label="Wedding Venue and Thank You"
      aria-hidden="true"
      style={{
        ['--vt-top' as string]: 'env(safe-area-inset-top, 0px)',
        ['--vt-bottom' as string]: 'env(safe-area-inset-bottom, 0px)',
        visibility: 'hidden',
        transform: 'translate3d(100%, 0, 0)',
      }}
      className="pointer-events-none absolute inset-0 z-[10] h-full w-full overflow-hidden isolate [touch-action:pan-y] will-change-transform bg-[#f9ead4] text-[#082c1d] font-[family-name:var(--font-courtyard)] select-text"
    >
      {/* Continuous Canvas scene: Mandap -> Reverse Temple Doorway -> Sunlit Lotus Pond */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[1] block h-full w-full"
        aria-hidden="true"
      />

      {/* Atmospheric left-edge feather bridging Celebrations horizontally into morning Venue sky */}
      <div
        ref={seamRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-[16%] bg-gradient-to-r from-[#fde7e7]/90 via-[#f9ead4]/45 to-transparent will-change-opacity"
        aria-hidden="true"
      />

      {/* Sacred mandap fire ambient ember glow */}
      <div
        ref={emberRef}
        style={{
          background:
            'radial-gradient(ellipse, #fff9bd 1%, rgba(255, 192, 53, 0.52) 33%, transparent 70%)',
          animation: 'vtEmber 2.8s ease-in-out infinite alternate',
        }}
        className="animate-vt-ember pointer-events-none absolute z-[2] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen motion-reduce:hidden"
        aria-hidden="true"
      />

      {/* Sweeping jasmine garland reveal strand across horizontal pan */}
      <img
        ref={jasmineRef}
        src={VENUE_TOUR_ASSETS.jasmine}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute left-0 top-[-10.9%] z-[5] origin-center select-none opacity-0 will-change-[transform,opacity,filter] [-webkit-user-drag:none]"
      />

      {/* Scene A: Venue Typography & Open in Maps CTA */}
      <div
        ref={venueOverlayRef}
        data-landscape="false"
        className="group pointer-events-none absolute inset-0 z-[3] overflow-hidden will-change-opacity"
      >
        <div ref={footWashRef} className={FOOT_WASH_CLS} aria-hidden="true" />

        <p
          ref={(el) => {
            venueLineRefs.current[0] = el;
          }}
          className={VENUE_LINE_CLS}
        >
          {VENUE_TOUR_CONFIG.headingLabel}
        </p>

        <h2 id="venue-mandap-heading" className="m-0 p-0">
          <span
            ref={(el) => {
              venueLineRefs.current[1] = el;
            }}
            className={VENUE_LINE_CLS}
          >
            {VENUE_TOUR_CONFIG.titleLineOne}
          </span>{' '}
          <em
            ref={(el) => {
              venueLineRefs.current[2] = el;
            }}
            className={`${VENUE_LINE_CLS} italic`}
          >
            {VENUE_TOUR_CONFIG.titleLineTwoItalic}
          </em>
        </h2>

        <address className="m-0 p-0 not-italic">
          <span
            ref={(el) => {
              venueLineRefs.current[3] = el;
            }}
            className={VENUE_LINE_CLS}
          >
            {VENUE_TOUR_CONFIG.venueName}
          </span>{' '}
          <span
            ref={(el) => {
              venueLineRefs.current[4] = el;
            }}
            className={VENUE_LINE_CLS}
          >
            {VENUE_TOUR_CONFIG.addressLine}
          </span>
        </address>

        <div ref={mapWrapRef} className="pointer-events-none absolute will-change-[transform,opacity]">
          {mapsHref ? (
            <a
              ref={mapLinkRef}
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={MAP_BTN_CLS}
            >
              <span>{VENUE_TOUR_CONFIG.mapsLabel}</span>
              <img
                ref={mapArrowRef}
                src={VENUE_TOUR_ASSETS.directionsIcon}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="block h-[0.84em] w-[0.84em] shrink-0 select-none [-webkit-user-drag:none]"
              />
            </a>
          ) : (
            <a
              ref={mapLinkRef}
              role="link"
              aria-disabled="true"
              aria-label="Open in Maps — venue link pending"
              title="Venue link pending"
              className={MAP_BTN_CLS}
            >
              <span>{VENUE_TOUR_CONFIG.mapsLabel}</span>
              <img
                ref={mapArrowRef}
                src={VENUE_TOUR_ASSETS.directionsIcon}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="block h-[0.84em] w-[0.84em] shrink-0 select-none [-webkit-user-drag:none]"
              />
            </a>
          )}
        </div>
      </div>

      {/* Scene B: Thank-You HTML Serif Copy & Screen-Reader Headings */}
      <div
        ref={pondOverlayRef}
        className="pointer-events-none absolute inset-0 z-[4]"
        aria-labelledby="pond-end-title"
        aria-hidden="true"
      >
        <h2 id="pond-end-title" className="sr-only">
          Thank You
        </h2>
        <div>
          {(window.PondScene?.message ?? [
            'The next time we climb',
            'these steps, we hope',
            'you’ll be there with us.',
            'WITH LOVE',
          ]).map((line, i) => (
            <span
              key={i}
              ref={(el) => {
                pondLineRefs.current[i] = el;
              }}
              className={POND_LINE_CLS}
              style={{ opacity: 0 }}
            >
              {line}
            </span>
          ))}
        </div>
        <span className="sr-only">Karthik &amp; Ananya</span>
      </div>
    </div>
  );
};

/** Reduced-motion static fallback rendering both Venue and Thank You cleanly in full frame. */
export const VenueAndThankYouReduced: React.FC<{ mapsHref?: string | null }> = ({
  mapsHref: mapsHrefProp,
}) => {
  const mapsHref =
    mapsHrefProp !== undefined ? mapsHrefProp : isValidHttpsUrl(VENUE_TOUR_CONFIG.mapsUrl);
  const venueCanvasRef = useRef<HTMLCanvasElement>(null);
  const pondCanvasRef = useRef<HTMLCanvasElement>(null);
  const [venueLayout, setVenueLayout] = useState<VenueArtboardLayout | null>(null);
  const [pondLines, setPondLines] = useState<
    Array<{ text: string; baseline: number; size: number; spacing: number; opacity: number }>
  >([]);

  useEffect(() => {
    let alive = true;
    const renderStatic = async () => {
      const api = window.PondScene;
      if (!api) return;
      const imgs = await Promise.all(ASSET_URLS.map(loadImage));
      if (!alive) return;
      await Promise.allSettled([
        document.fonts?.load('24px "Courtyard Serif"'),
        document.fonts?.load('italic 24px "Courtyard Serif"'),
      ]);

      const vc = venueCanvasRef.current;
      const pc = pondCanvasRef.current;
      if (vc) {
        const r = vc.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        vc.width = Math.round(r.width * dpr);
        vc.height = Math.round(r.height * dpr);
        const ctx = vc.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          api.environment(ctx, imgs, r.width, r.height, 0);
          setVenueLayout(computeVenueLayout(r.width, r.height));
        }
      }
      if (pc) {
        const r = pc.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        pc.width = Math.round(r.width * dpr);
        pc.height = Math.round(r.height * dpr);
        const ctx = pc.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          api.environment(ctx, imgs, r.width, r.height, api.duration);
          api.calligraphy(ctx, imgs, r.width, r.height, api.duration);
          setPondLines(api.textLayout(r.width, r.height, api.duration));
        }
      }
    };
    void renderStatic();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="flex w-full flex-col">
      <section
        className="relative h-[100svh] w-full overflow-hidden bg-[#f9ead4]"
        aria-labelledby="venue-static-title"
      >
        <canvas
          ref={venueCanvasRef}
          className="pointer-events-none absolute inset-0 z-[1] block h-full w-full"
          aria-hidden="true"
        />
        {venueLayout && (
          <div
            data-landscape={venueLayout.landscape ? 'true' : 'false'}
            className="group absolute inset-0 z-[3] overflow-hidden"
          >
            <div
              className={FOOT_WASH_CLS}
              style={{ opacity: venueLayout.footerOpacity, top: px(venueLayout.footerTop) }}
              aria-hidden="true"
            />
            {venueLayout.text.slice(0, 3).map((line, i) => (
              <span
                key={i}
                className={`${VENUE_LINE_CLS}${line.italic ? ' italic' : ''}`}
                style={{
                  left: px(line.x),
                  top: px(line.y - line.size * 0.837),
                  fontSize: px(line.size),
                  letterSpacing: `${line.spacing}em`,
                }}
              >
                {line.text}
              </span>
            ))}
            <address className="m-0 p-0 not-italic">
              {venueLayout.text.slice(3).map((line, i) => (
                <span
                  key={i + 3}
                  className={VENUE_LINE_CLS}
                  style={{
                    left: px(line.x),
                    top: px(line.y - line.size * 0.837),
                    fontSize: px(line.size),
                    letterSpacing: `${line.spacing}em`,
                  }}
                >
                  {line.text}
                </span>
              ))}
            </address>
            <h2 id="venue-static-title" className="sr-only">
              {VENUE_TOUR_CONFIG.titleLineOne} {VENUE_TOUR_CONFIG.titleLineTwoItalic}
            </h2>
            <div
              className="absolute"
              style={{
                left: px(venueLayout.bx),
                top: px(venueLayout.by),
                width: px(venueLayout.bw),
                height: px(venueLayout.bh),
              }}
            >
              <a
                href={mapsHref ?? undefined}
                target={mapsHref ? '_blank' : undefined}
                rel={mapsHref ? 'noopener noreferrer' : undefined}
                aria-disabled={!mapsHref ? 'true' : undefined}
                className={MAP_BTN_CLS}
                style={{
                  fontSize: px(
                    Math.min(
                      venueLayout.w * 0.054,
                      venueLayout.bw / 7.6,
                      Math.max(16, 43 * venueLayout.s),
                    ),
                  ),
                  gap: px(Math.max(7, venueLayout.s * 20)),
                }}
              >
                <span>{VENUE_TOUR_CONFIG.mapsLabel}</span>
                <img
                  src={VENUE_TOUR_ASSETS.directionsIcon}
                  alt=""
                  aria-hidden="true"
                  className="block h-[0.84em] w-[0.84em] shrink-0 select-none [-webkit-user-drag:none]"
                />
              </a>
            </div>
          </div>
        )}
      </section>

      <section
        className="relative h-[100svh] w-full overflow-hidden bg-[#f9ead4]"
        aria-labelledby="pond-static-title"
      >
        <canvas
          ref={pondCanvasRef}
          className="pointer-events-none absolute inset-0 z-[1] block h-full w-full"
          aria-hidden="true"
        />
        <h2 id="pond-static-title" className="sr-only">
          Thank You
        </h2>
        <div className="pointer-events-none absolute inset-0 z-[4]">
          {pondLines.map((line, i) => (
            <span
              key={i}
              className={POND_LINE_CLS}
              style={{
                top: px(line.baseline - 0.837 * line.size),
                fontSize: px(line.size),
                letterSpacing: `${line.spacing}em`,
                opacity: line.opacity,
              }}
            >
              {line.text}
            </span>
          ))}
          <span className="sr-only">Karthik &amp; Ananya</span>
        </div>
      </section>
    </div>
  );
};

export default VenueAndThankYouStage;
