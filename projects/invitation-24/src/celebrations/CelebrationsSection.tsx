import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  celebrationAsset,
  loadCelebrationEvents,
  preloadImage,
  type CelebrationEvent,
} from './celebrationEvents';
import {
  CelebrationCarousel,
  CelebrationCarouselNav,
  useCelebrationCarousel,
} from './CelebrationCarousel';
import './celebrations.css';

interface CelebrationsStageProps {
  /** Scroll-trigger element placed right after #courtyard-pan-trigger inside .tw-story. */
  triggerSelector: string;
  /** Shared sticky stage element (.tw-stage) coordinating CSS vars with CourtyardPanStage. */
  hostStageRef: React.RefObject<HTMLDivElement | null>;
}

const BRANCH_LEFT_SRC = `${import.meta.env.BASE_URL}temple-water/branch-left.webp`;
const BRANCH_RIGHT_SRC = `${import.meta.env.BASE_URL}temple-water/branch-right.webp`;

function useCelebrationManifest(): CelebrationEvent[] {
  const [events, setEvents] = useState<CelebrationEvent[]>([]);
  useEffect(() => {
    let alive = true;
    loadCelebrationEvents()
      .then((list) => {
        if (alive && list.length > 0) {
          setEvents(list);
          void preloadImage(celebrationAsset(list[0].image));
        }
      })
      .catch(() => {
        // Ignore fetch errors safely
      });
    return () => {
      alive = false;
    };
  }, []);
  return events;
}

interface CelebrationsUiProps {
  events: CelebrationEvent[];
  carouselActive: boolean;
  reducedMotion?: boolean;
  uiRef?: React.RefObject<HTMLDivElement | null>;
}

const CelebrationsUi: React.FC<CelebrationsUiProps> = ({
  events,
  carouselActive,
  reducedMotion = false,
  uiRef,
}) => {
  const carousel = useCelebrationCarousel({
    events,
    revealed: carouselActive,
    reducedMotion,
  });

  // Preload Venue & Pond scroll artwork quietly once Celebrations reveals
  useEffect(() => {
    if (!carouselActive) return;
    const base = import.meta.env.BASE_URL;
    void preloadImage(`${base}venue/assets/mandap.webp`);
    void preloadImage(`${base}venue/assets/jasmine.webp`);
    void preloadImage(`${base}pond/assets/doorway.webp`);
    void preloadImage(`${base}pond/assets/temple-pond.webp`);
  }, [carouselActive]);

  return (
    <div ref={uiRef} className="pp-ui">
      <div className="pp-header">
        <h2 className="pp-heading">
          <span className="pp-heading-ink">The Celebrations</span>
        </h2>
        <img
          className="pp-lotus"
          src={celebrationAsset('gold-lotus.svg')}
          alt=""
          aria-hidden="true"
        />
      </div>

      <div
        className="pp-card-outer pp-card-outer--revealed"
        tabIndex={carouselActive ? 0 : -1}
        aria-roledescription="carousel"
        aria-label="Wedding celebrations"
        onKeyDown={carousel.handleKeyDown}
      >
        <CelebrationCarousel
          activeEvent={carousel.activeEvent}
          direction={carousel.direction}
          revealed={carouselActive}
          hasSwitched={carousel.hasSwitched}
          reducedMotion={reducedMotion}
          onPauseChange={carousel.setIsPaused}
          onSwipeStart={carousel.handleSwipeStart}
          onSwipeEnd={carousel.handleSwipeEnd}
        />
      </div>

      <div className="pp-footer-slot">
        <CelebrationCarouselNav
          events={events}
          index={carousel.index}
          revealed={carouselActive}
          isPaused={carousel.isPaused}
          reducedMotion={reducedMotion}
          onGo={carousel.go}
          onSelectIndex={carousel.goTo}
        />
      </div>
    </div>
  );
};

/**
 * Plumeria Passage — coordinated GSAP ScrollTrigger transition from Our Families to The Celebrations:
 *   0–15%:  Families text exits upward; overhead plumeria canopy descends from -35% into top 25–35%.
 *   15–30%: Prominent plumeria blossom detaches gently off its exact branch stem attachment point.
 *   30–50%: Gravity fall with subtle sideways air-resistance drift + 3 delicate falling petals.
 *   50–80%: Blossom approaches camera (scale 1 -> 2.6 -> 5 -> full-viewport macro coverage) while
 *           background gains soft depth-of-field blur & reduces prominence.
 *   80–90%: Cream & golden-yellow petals cover 100% of viewport; underlying scene swaps invisibly.
 *   90–100%: Flower glides past camera while choreographing header ink, lotus bloom, card unfold,
 *            gilt paper shimmer, editorial event copy, and carousel navigation directly on screen.
 */
export function CelebrationsStage(props: CelebrationsStageProps) {
  const [mounted, setMounted] = useState(
    () => typeof window !== 'undefined' && window.scrollY > window.innerHeight * 0.6,
  );

  useEffect(() => {
    if (mounted) return;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    const activate = () => setMounted(true);
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.6) activate();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    if ('requestIdleCallback' in window) {
      idleId = (
        window as Window & {
          requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
        }
      ).requestIdleCallback(activate, { timeout: 2800 });
    } else {
      timerId = setTimeout(activate, 1800);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleId !== null && 'cancelIdleCallback' in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
    };
  }, [mounted]);

  if (!mounted) return null;
  return <CelebrationsStageInner {...props} />;
}

function CelebrationsStageInner({ triggerSelector, hostStageRef }: CelebrationsStageProps) {
  const events = useCelebrationManifest();
  const [carouselActive, setCarouselActive] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLImageElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const branchLayerRef = useRef<HTMLDivElement>(null);
  const flowerRef = useRef<HTMLImageElement>(null);
  const petal1Ref = useRef<HTMLImageElement>(null);
  const petal2Ref = useRef<HTMLImageElement>(null);
  const petal3Ref = useRef<HTMLImageElement>(null);
  const petal4Ref = useRef<HTMLImageElement>(null);
  const petal5Ref = useRef<HTMLImageElement>(null);
  const petal6Ref = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let alive = true;
      let st: ScrollTrigger | null = null;
      let passageTween: gsap.core.Tween | null = null;
      let uiRevealTl: gsap.core.Timeline | null = null;
      let visible = false;
      let interactive = false;
      let mode: 'idle' | 'playing' | 'done' = 'idle';
      let uiRevealed = false;
      const state = { p: 0 };

      const resetHostVars = () => {
        const host = hostStageRef.current;
        if (!host) return;
        host.style.removeProperty('--cp-fam-exit-opacity');
        host.style.removeProperty('--cp-fam-exit-y');
        host.style.removeProperty('--cp-dof-blur');
        host.style.removeProperty('--cp-dof-scale');
        host.style.removeProperty('--cp-handoff-opacity');
      };

      const uiEls = () => {
        const ui = uiRef.current;
        if (!ui) return null;
        return {
          headingInk: ui.querySelector<HTMLElement>('.pp-heading-ink'),
          lotus: ui.querySelector<HTMLElement>('.pp-lotus'),
          card: ui.querySelector<HTMLElement>('.pp-card-outer'),
          cardImg: ui.querySelector<HTMLElement>('.pp-card-face-img'),
          cardFoil: ui.querySelector<HTMLElement>('.pp-card-foil-sweep'),
          cardTitle: ui.querySelector<HTMLElement>('.pp-card-title'),
          cardRule: ui.querySelector<HTMLElement>('.pp-card-rule'),
          cardDate: ui.querySelector<HTMLElement>('.pp-card-datetime'),
          cardDesc: ui.querySelector<HTMLElement>('.pp-card-desc'),
          footer: ui.querySelector<HTMLElement>('.pp-footer-slot'),
        };
      };

      const setCardContentsHidden = (els: NonNullable<ReturnType<typeof uiEls>>) => {
        if (els.cardImg) {
          gsap.set(els.cardImg, { scale: 1.09, opacity: 0.82 });
        }
        if (els.cardFoil) {
          gsap.set(els.cardFoil, { xPercent: -135, opacity: 0 });
        }
        if (els.cardTitle) {
          gsap.set(els.cardTitle, {
            opacity: 0,
            y: 9,
            filter: 'blur(3px)',
            clipPath: 'inset(-14% 102% -14% -6%)',
          });
        }
        if (els.cardRule) {
          gsap.set(els.cardRule, { opacity: 0, scaleX: 0, transformOrigin: 'left center' });
        }
        if (els.cardDate) {
          gsap.set(els.cardDate, { opacity: 0, y: 7, letterSpacing: '0.09em' });
        }
        if (els.cardDesc) {
          gsap.set(els.cardDesc, { opacity: 0, y: 8, filter: 'blur(2.5px)' });
        }
      };

      const resetUiHidden = () => {
        uiRevealed = false;
        setCarouselActive(false);
        uiRevealTl?.kill();
        uiRevealTl = null;
        const els = uiEls();
        if (!els) return;
        if (els.headingInk) {
          gsap.set(els.headingInk, {
            opacity: 0,
            y: 12,
            rotation: -1.4,
            filter: 'blur(5px)',
            clipPath: 'inset(-22% 106% -26% -8%)',
          });
        }
        if (els.lotus) {
          gsap.set(els.lotus, {
            opacity: 0,
            scale: 0.36,
            rotation: -16,
            filter: 'brightness(1.6)',
          });
        }
        if (els.card) {
          gsap.set(els.card, {
            opacity: 0,
            y: 28,
            scale: 0.93,
            transformPerspective: 1100,
            rotationX: 7,
          });
        }
        setCardContentsHidden(els);
        if (els.footer) {
          gsap.set(els.footer, { opacity: 0, y: 12 });
        }
      };

      const clearUiToVisible = () => {
        uiRevealed = true;
        uiRevealTl?.kill();
        uiRevealTl = null;
        const els = uiEls();
        if (!els) {
          setCarouselActive(true);
          return;
        }
        const targets = [
          els.headingInk,
          els.lotus,
          els.card,
          els.cardImg,
          els.cardTitle,
          els.cardRule,
          els.cardDate,
          els.cardDesc,
          els.footer,
        ].filter(Boolean);
        if (targets.length) {
          gsap.set(targets, { clearProps: 'all', opacity: 1 });
        }
        if (els.cardFoil) {
          gsap.set(els.cardFoil, { opacity: 0, xPercent: 185 });
        }
        setCarouselActive(true);
      };

      const playUiEntrance = () => {
        if (uiRevealed) return;
        uiRevealed = true;
        const els = uiEls();
        if (!els) return;
        setCardContentsHidden(els);
        uiRevealTl?.kill();
        const tl = gsap.timeline({
          onComplete: () => {
            clearUiToVisible();
          },
        });
        if (els.headingInk) {
          tl.to(
            els.headingInk,
            {
              opacity: 1,
              y: 0,
              rotation: 0,
              filter: 'blur(0px)',
              clipPath: 'inset(-22% -8% -26% -8%)',
              duration: 0.68,
              ease: 'power3.out',
            },
            0,
          );
        }
        if (els.lotus) {
          tl.to(
            els.lotus,
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              filter: 'brightness(1)',
              duration: 0.52,
              ease: 'back.out(1.65)',
            },
            0.16,
          );
        }
        if (els.card) {
          tl.to(
            els.card,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotationX: 0,
              duration: 0.86,
              ease: 'power3.out',
            },
            0.12,
          );
        }
        if (els.cardImg) {
          tl.to(
            els.cardImg,
            { scale: 1, opacity: 1, duration: 1.08, ease: 'power2.out' },
            0.14,
          );
        }
        if (els.cardFoil) {
          tl.to(
            els.cardFoil,
            { xPercent: 185, duration: 0.94, ease: 'power2.inOut' },
            0.38,
          )
            .to(els.cardFoil, { opacity: 0.82, duration: 0.24, ease: 'power1.out' }, 0.38)
            .to(els.cardFoil, { opacity: 0, duration: 0.36, ease: 'power1.in' }, 0.96);
        }
        if (els.cardTitle) {
          tl.to(
            els.cardTitle,
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              clipPath: 'inset(-14% -6% -14% -6%)',
              duration: 0.6,
              ease: 'power3.out',
            },
            0.46,
          );
        }
        if (els.cardRule) {
          tl.to(
            els.cardRule,
            { opacity: 1, scaleX: 1, duration: 0.46, ease: 'power2.out' },
            0.66,
          );
        }
        if (els.cardDate) {
          tl.to(
            els.cardDate,
            { opacity: 1, y: 0, letterSpacing: '0.03em', duration: 0.46, ease: 'power2.out' },
            0.76,
          );
        }
        if (els.cardDesc) {
          tl.to(
            els.cardDesc,
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.48, ease: 'power3.out' },
            0.88,
          );
        }
        if (els.footer) {
          tl.to(
            els.footer,
            { opacity: 1, y: 0, duration: 0.44, ease: 'power2.out' },
            0.94,
          );
        }
        uiRevealTl = tl;
      };

      const smoothStep = (a: number, b: number, x: number) => {
        const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
        return t * t * (3 - 2 * t);
      };

      const applyProgress = (p: number) => {
        const host = hostStageRef.current;
        const sky = skyRef.current;
        const ui = uiRef.current;
        const branchLayer = branchLayerRef.current;
        const flower = flowerRef.current;
        const p1 = petal1Ref.current;
        const p2 = petal2Ref.current;
        const p3 = petal3Ref.current;
        const p4 = petal4Ref.current;
        const p5 = petal5Ref.current;
        const p6 = petal6Ref.current;
        if (!sky || !ui || !branchLayer || !flower || !p1 || !p2 || !p3 || !p4 || !p5 || !p6) return;

        const nextVisible = p > 0.0005;
        if (visible !== nextVisible) {
          visible = nextVisible;
          stageEl.classList.toggle('pp-visible', nextVisible);
        }
        const nextInteractive = p >= 0.91;
        if (interactive !== nextInteractive) {
          interactive = nextInteractive;
          stageEl.classList.toggle('pp-interactive', nextInteractive);
        }

        if (p <= 0.0005) {
          resetHostVars();
          sky.style.opacity = '0';
          ui.style.opacity = '0';
          return;
        }

        const W = stageEl.clientWidth || 393;
        const H = stageEl.clientHeight || 876;

        // === Stage 1 (0–16%): Families text drifts upward; overhead canopy eases in & sways ===
        const textExitT = smoothStep(0.0, 0.14, p);
        const branchInT = smoothStep(0.0, 0.16, p);
        const branchOutT = smoothStep(0.46, 0.74, p);

        const branchY = -H * 0.35 * (1 - branchInT) - H * 0.36 * branchOutT;
        const branchOpacity = (1 - smoothStep(0.56, 0.74, p)) * smoothStep(0.0, 0.04, p);

        branchLayer.style.transform = `translate3d(0, ${branchY.toFixed(2)}px, 0)`;
        branchLayer.style.opacity = branchOpacity.toFixed(4);

        // Exact attachment coordinates of main lower flower on branch-left.webp (width:106%, left:-12%, top:-4%)
        // Measured yellow throat heart inside branch-left.webp (862x548): (42.1%, 39.7%)
        const bW = W * 1.06;
        const bH = bW * (548 / 862);
        const attachX = -0.12 * W + 0.421 * bW;
        const attachY = -0.04 * H + 0.397 * bH + branchY;
        const baseFlowerW = Math.max(58, W * 0.165);
        const baseFlowerH = baseFlowerW * (837 / 861);

        // === Aerodynamic 3D pinwheel fall: anticipation -> double-S glide & air-stall -> macro fly-in -> exit ===
        const coverSwap = p >= 0.84;
        const exitT = smoothStep(0.88, 0.99, p);

        // Guaranteed full-viewport coverage from inscribed opaque circle radius (25.4% of min side)
        const halfDiag = Math.hypot(W * 0.5, H * 0.5);
        const opaqueR1 = 0.254 * Math.min(baseFlowerW, baseFlowerH);
        const fullCoverScale = (halfDiag * 1.32) / opaqueR1;

        let fx = attachX;
        let fy = attachY;
        let fScale = 1;
        let fRotZ = -4;
        let fRotX = 0;
        let fRotY = 0;
        let fBlur = 0;
        let fBright = 1;

        if (p < 0.16) {
          // Resting on the moving canopy branch with a gentle breeze shiver
          fx = attachX;
          fy = attachY;
          fScale = 1;
          fRotZ = -4 + Math.sin(p * 32) * 1.8;
          fRotX = Math.sin(p * 26) * 3;
        } else if (p < 0.25) {
          // Stem anticipation & release: gentle nod downward before detaching cleanly
          const rel = smoothStep(0.16, 0.25, p);
          fx = attachX + Math.sin(rel * Math.PI * 0.85) * W * 0.024;
          fy = attachY + rel * rel * H * 0.042;
          fScale = 1 + rel * 0.11;
          fRotZ = -4 + rel * 24 + Math.sin(rel * Math.PI * 2) * 4;
          fRotX = rel * 16;
          fRotY = -rel * 12;
        } else if (p < 0.62) {
          // Natural falling, flying & floating: double-S pendulum glide with coupled buoyancy stalls
          // Horizontal air currents sweep right -> stall & bank left -> drift gracefully toward center
          const g = (p - 0.25) / (0.62 - 0.25); // 0..1
          const gEase = smoothStep(0.0, 1.0, g);
          const sx = attachX + W * 0.012;
          const sy = attachY + H * 0.042;
          const targetX = W * 0.5;
          const targetY = H * 0.52;

          // Asymmetric wind-carried double S-swoop
          const env = Math.sin(g * Math.PI); // peaks mid-air, settles cleanly at camera center
          const swayX =
            (Math.sin(g * Math.PI * 2.0) * W * 0.165 + Math.sin(g * Math.PI * 3.0) * W * 0.022) *
            (0.45 + 0.55 * env);
          // Coupled buoyancy: vertical speed softens whenever flower swings broadside at arc apexes!
          const airLift = Math.abs(Math.sin(g * Math.PI * 2.0)) * H * 0.028 * env;
          const fallCurve = 0.35 * g * g + 0.65 * gEase;

          fx = sx + (targetX - sx) * gEase + swayX;
          fy = sy + (targetY - sy) * fallCurve - airLift;

          // Bank naturally into the sideways velocity (derivative of sway)
          const velX = Math.cos(g * Math.PI * 2.0);
          fRotY = velX * 26 * (0.3 + 0.7 * env);
          fRotX = (14 + Math.sin(g * Math.PI * 2.2 - 0.6) * 20) * (0.3 + 0.7 * (1 - g * 0.45));
          // Continuous pinwheel frangipani helicopter spin accelerating smoothly mid-fall
          fRotZ = 20 + g * 195 + Math.sin(g * Math.PI * 2.0) * 14;
          // Depth breathing as the gliding blossom rides closer toward the camera
          fScale = 1.11 + Math.pow(g, 1.15) * 1.95; // ~1.11 -> ~3.06
        } else if (p < 0.87) {
          // Graceful macro fly-in: spiral center-in exponentially while flattening 3D tilt for full cover
          const appU = smoothStep(0.62, 0.84, p);
          const expScale = 3.06 * Math.pow(fullCoverScale / 3.06, appU);
          const damp = 1 - appU;
          fx = W * 0.5 + Math.sin(appU * Math.PI) * W * 0.028 * damp;
          fy = H * 0.52 - appU * H * 0.02 - Math.sin(appU * Math.PI) * H * 0.015 * damp;
          fScale = expScale;
          // Flatten rotateX/rotateY smoothly to 0 so the flower heart & petals cover all 4 corners
          fRotX = damp * damp * 14;
          fRotY = -damp * damp * 18;
          fRotZ = 215 + appU * 78;
          // Subtle photographic lens-proximity softness (keeps petal veins crisp, never muddy)
          const macroProx = smoothStep(0.76, 0.86, p);
          fBlur = macroProx * 0.9;
          fBright = 1 + macroProx * 0.04;
        } else {
          // Sail softly past the camera lens with natural downward drift & gentle bokeh dissolve
          fScale = fullCoverScale * (1 + exitT * 0.46);
          fx = W * 0.5 - exitT * W * 0.06;
          fy = H * 0.5 + exitT * H * 0.14;
          fRotX = exitT * 8;
          fRotY = -exitT * 10;
          fRotZ = 293 + exitT * 24;
          fBlur = 0.9 + exitT * 2.4;
          fBright = 1.04 + exitT * 0.035;
        }

        const flowerOpacity = smoothStep(0.0, 0.05, p) * (1 - exitT);

        // Rasterize the GPU layer at full native 861x837 resolution and scale down/up cleanly
        // so the browser never upscales a tiny 65px composited bitmap during the macro zoom.
        const rasterW = 861;
        const rasterH = 837;
        const renderScale = (baseFlowerW * fScale) / rasterW;

        flower.style.width = `${rasterW}px`;
        flower.style.height = `${rasterH}px`;
        flower.style.maxWidth = 'none';
        flower.style.opacity = flowerOpacity.toFixed(4);
        flower.style.filter =
          fBlur > 0.05
            ? `blur(${fBlur.toFixed(2)}px) brightness(${fBright.toFixed(3)})`
            : `drop-shadow(0 9px 22px rgba(72, 50, 14, 0.19)) brightness(${fBright.toFixed(3)})`;
        flower.style.transform = `perspective(920px) translate3d(${(fx - rasterW * 0.5).toFixed(
          2,
        )}px, ${(fy - rasterH * 0.5).toFixed(2)}px, 0) rotateZ(${fRotZ.toFixed(
          2,
        )}deg) rotateX(${fRotX.toFixed(2)}deg) rotateY(${fRotY.toFixed(2)}deg) scale(${renderScale.toFixed(
          4,
        )})`;

        // 6 layered real-feeling floating petals (varied depth, bokeh blur, buoyancy stalls & 3D tumbling)
        const updatePetal = (
          el: HTMLImageElement,
          startP: number,
          endP: number,
          x0: number,
          y0: number,
          dx: number,
          dy: number,
          size: number,
          rotZ0: number,
          spinZ: number,
          freq: number,
          ampX: number,
          phase: number,
          blurPx: number,
          maxOp: number,
        ) => {
          if (p <= startP || p >= endP) {
            el.style.opacity = '0';
            return;
          }
          const u = (p - startP) / (endP - startP);
          const uEase = smoothStep(0, 1, u);
          const op = smoothStep(startP, startP + 0.06, p) * (1 - smoothStep(endP - 0.11, endP, p));

          // Multi-harmonic side-to-side flutter & buoyancy slowdown at broadside swings
          const sway =
            Math.sin(u * Math.PI * freq + phase) * ampX * W +
            Math.sin(u * Math.PI * (freq * 1.9) + phase * 1.4) * ampX * 0.22 * W;
          const liftStall = Math.abs(Math.sin(u * Math.PI * freq + phase)) * H * 0.018;
          const x = x0 + dx * uEase + sway;
          const y = y0 + dy * (0.28 * u * u + 0.72 * uEase) - liftStall;

          // Full 3D fluttering tumble
          const rz = rotZ0 + spinZ * u + Math.sin(u * Math.PI * freq + phase) * 28;
          const rx = Math.sin(u * Math.PI * (freq * 1.35) + phase) * 58;
          const ry = Math.cos(u * Math.PI * (freq * 1.15) + phase * 0.8) * 52;
          const sc = 0.88 + Math.sin(u * Math.PI) * 0.34;

          el.style.width = `${size.toFixed(1)}px`;
          el.style.opacity = (op * maxOp).toFixed(4);
          el.style.filter =
            blurPx > 0.2
              ? `blur(${blurPx.toFixed(1)}px) drop-shadow(0 4px 10px rgba(84, 62, 24, 0.12))`
              : 'drop-shadow(0 3px 7px rgba(84, 62, 24, 0.15))';
          el.style.transform = `perspective(760px) translate3d(${x.toFixed(1)}px, ${y.toFixed(
            1,
          )}px, 0) rotateZ(${rz.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(
            1,
          )}deg) scale(${sc.toFixed(3)})`;
        };

        // Background & midground drifting petals
        updatePetal(p1, 0.15, 0.72, W * 0.74, H * 0.10, -W * 0.24, H * 0.90, W * 0.095, -24, 210, 2.4, 0.085, 0.3, 0, 0.95);
        updatePetal(p2, 0.19, 0.76, W * 0.16, H * 0.14, W * 0.20, H * 0.88, W * 0.072, 32, -180, 2.8, 0.072, 1.5, 0.4, 0.9);
        updatePetal(p3, 0.24, 0.79, W * 0.56, H * 0.07, W * 0.14, H * 0.86, W * 0.062, -52, 165, 3.1, 0.06, 2.4, 0.9, 0.82);
        updatePetal(p4, 0.28, 0.83, W * 0.34, H * 0.09, -W * 0.18, H * 0.88, W * 0.056, 14, -220, 2.6, 0.068, 0.9, 1.3, 0.78);
        // Closer foreground soft-bokeh sweeping petals for depth parallax
        updatePetal(p5, 0.34, 0.85, W * 0.86, H * 0.12, -W * 0.48, H * 0.96, W * 0.128, -38, 175, 2.0, 0.095, 2.1, 1.6, 0.86);
        updatePetal(p6, 0.40, 0.90, W * 0.08, H * 0.18, W * 0.42, H * 0.92, W * 0.112, 48, -150, 2.2, 0.082, 0.6, 1.8, 0.8);

        // Background depth-of-field blur & Families exit (slight overscan hides blurred edge cleanly)
        const dofT = smoothStep(0.32, 0.76, p);
        const dofBlur = dofT * 11;
        const dofScale = 1 + dofT * 0.065;
        if (host) {
          host.style.setProperty('--cp-fam-exit-opacity', String(+(1 - textExitT).toFixed(4)));
          host.style.setProperty('--cp-fam-exit-y', `${(-24 * textExitT).toFixed(2)}px`);
          host.style.setProperty('--cp-dof-blur', `${dofBlur.toFixed(2)}px`);
          host.style.setProperty('--cp-dof-scale', dofScale.toFixed(4));
          // Swap underlying scene ONLY while flower petals completely cover the viewport
          host.style.setProperty('--cp-handoff-opacity', coverSwap ? '0' : '1');
        }

        // Underlying Celebrations scene switches ON invisibly right underneath 100% petal coverage
        sky.style.opacity = coverSwap ? '1' : '0';
        ui.style.opacity = coverSwap ? '1' : '0';

        if (p >= 0.84 && mode === 'playing' && !uiRevealed) {
          playUiEntrance();
        }
      };

      const startPassage = () => {
        window.dispatchEvent(new CustomEvent('inv24:snap-families'));
        passageTween?.kill();
        resetUiHidden();
        mode = 'playing';
        state.p = 0;
        applyProgress(0);
        passageTween = gsap.to(state, {
          p: 1,
          duration: 4.35,
          ease: 'none',
          onUpdate: () => applyProgress(state.p),
          onComplete: () => {
            passageTween = null;
            mode = 'done';
            applyProgress(1);
            if (!uiRevealed) playUiEntrance();
          },
        });
      };

      const snapToCelebrationsComplete = () => {
        window.dispatchEvent(new CustomEvent('inv24:snap-families'));
        passageTween?.kill();
        passageTween = null;
        mode = 'done';
        state.p = 1;
        applyProgress(1);
        clearUiToVisible();
      };

      const resetToFamilies = () => {
        passageTween?.kill();
        passageTween = null;
        mode = 'idle';
        state.p = 0;
        applyProgress(0);
        resetUiHidden();
      };

      const evaluateTrigger = (progress: number) => {
        if (progress >= 0.03) {
          if (mode === 'idle') {
            if (progress >= 0.95) {
              snapToCelebrationsComplete();
            } else {
              startPassage();
            }
          }
        } else if (progress <= 0.015 && mode !== 'idle') {
          resetToFamilies();
        }
      };

      resetUiHidden();

      Promise.all([
        preloadImage(BRANCH_LEFT_SRC),
        preloadImage(BRANCH_RIGHT_SRC),
        preloadImage(celebrationAsset('plumeria-flower.webp')),
        preloadImage(celebrationAsset('plumeria-petal.webp')),
        preloadImage(celebrationAsset('celebrations-sky.webp')),
        preloadImage(celebrationAsset('haldi.webp')),
        preloadImage(celebrationAsset('gold-lotus.svg')),
      ]).then(() => {
        if (!alive) return;
        const triggerEl = document.querySelector<HTMLElement>(triggerSelector);
        if (!triggerEl) return;

        st = ScrollTrigger.create({
          trigger: triggerEl,
          start: 'top top',
          end: 'bottom bottom',
          invalidateOnRefresh: true,
          onUpdate: (self) => evaluateTrigger(self.progress),
          onRefresh: (self) => {
            if (self.progress >= 0.95 && mode !== 'done') {
              snapToCelebrationsComplete();
            } else if (self.progress <= 0.015 && mode !== 'idle') {
              resetToFamilies();
            }
          },
        });
        evaluateTrigger(st.progress);
        ScrollTrigger.refresh();
      });

      const onResize = () => {
        if (mode !== 'idle') applyProgress(state.p);
      };
      window.addEventListener('resize', onResize, { passive: true });

      return () => {
        alive = false;
        window.removeEventListener('resize', onResize);
        passageTween?.kill();
        uiRevealTl?.kill();
        st?.kill();
        stageEl.classList.remove('pp-visible', 'pp-interactive');
        resetHostVars();
      };
    });

    return () => mm.revert();
  }, [triggerSelector, hostStageRef]);

  return (
    <div ref={stageRef} className="pp-stage" aria-label="The Celebrations">
      {/* Revealed pastel blue-to-blush sky (hidden until flower fills 100% of viewport) */}
      <img
        ref={skyRef}
        className="pp-sky"
        src={celebrationAsset('celebrations-sky.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />

      {/* Celebrations editorial card & carousel (choreographed right under petal reveal) */}
      <CelebrationsUi
        events={events}
        carouselActive={carouselActive}
        uiRef={uiRef}
      />

      {/* Overhead plumeria canopy entering from top (-35% -> 0) */}
      <div ref={branchLayerRef} className="pp-branch-layer" aria-hidden="true">
        <div className="pp-branch-left-outer">
          <img src={BRANCH_LEFT_SRC} alt="" draggable={false} />
        </div>
        <div className="pp-branch-right-outer">
          <img src={BRANCH_RIGHT_SRC} alt="" draggable={false} />
        </div>
      </div>

      {/* 6 layered 3D-tumbling plumeria petals (background + closer soft-bokeh foreground) */}
      <img
        ref={petal1Ref}
        className="pp-fall-petal"
        src={celebrationAsset('plumeria-petal.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      <img
        ref={petal2Ref}
        className="pp-fall-petal"
        src={celebrationAsset('plumeria-petal.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      <img
        ref={petal3Ref}
        className="pp-fall-petal"
        src={celebrationAsset('plumeria-petal.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      <img
        ref={petal4Ref}
        className="pp-fall-petal"
        src={celebrationAsset('plumeria-petal.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />

      {/* Hero single plumeria blossom detaching -> gliding/floating/spinning in 3D -> macro passage */}
      <img
        ref={flowerRef}
        className="pp-hero-flower"
        src={celebrationAsset('plumeria-flower.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />

      {/* Foreground bokeh sweeping petals crossing closer to the camera lens */}
      <img
        ref={petal5Ref}
        className="pp-fall-petal"
        style={{ zIndex: 8 }}
        src={celebrationAsset('plumeria-petal.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      <img
        ref={petal6Ref}
        className="pp-fall-petal"
        style={{ zIndex: 8 }}
        src={celebrationAsset('plumeria-petal.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
    </div>
  );
}

/** Reduced-motion static fallback rendered directly after Our Families. */
export function CelebrationsStatic() {
  const events = useCelebrationManifest();

  useEffect(() => {
    void preloadImage(celebrationAsset('celebrations-sky.webp'));
    void preloadImage(celebrationAsset('haldi.webp'));
  }, []);

  return (
    <section className="pp-static-section" aria-label="The Celebrations">
      <img
        className="pp-sky"
        src={celebrationAsset('celebrations-sky.webp')}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      <CelebrationsUi
        events={events}
        carouselActive
        reducedMotion
      />
    </section>
  );
}

export default CelebrationsStage;
