import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import './thank-you.css';

gsap.registerPlugin(ScrollTrigger);

const THANK_YOU_ASSETS = {
  background: '/invitation-23/assets/thank-you/background.webp',
  hanger: '/invitation-23/assets/thank-you/hanger.png',
  banner: '/invitation-23/assets/thank-you/banner.png',
  rolledCloth: '/invitation-23/assets/thank-you/rolled-cloth.png',
  tassel: '/invitation-23/assets/thank-you/tassel.png',
} as const;

/** Exact proportional percentages computed from the 900x1600 layout.json coordinates. */
const STAGE = {
  bannerLeftPct: (122 / 900) * 100, // 13.5556%
  bannerTopPct: (302 / 1600) * 100, // 18.875%
  bannerWidthPct: (654 / 900) * 100, // 72.6667%
  bannerHeightPct: (874 / 1600) * 100, // 54.625%

  hangerLeftPct: (65 / 900) * 100, // 7.2222%
  hangerTopPct: (119 / 1600) * 100, // 7.4375%
  hangerWidthPct: (772 / 900) * 100, // 85.7778%
  hangerHeightPct: (235 / 1600) * 100, // 14.6875%

  tasselLeftPct: (430 / 900) * 100, // 47.7778%
  tasselTopPct: (1169 / 1600) * 100, // 73.0625%
  tasselWidthPct: (50 / 900) * 100, // 5.5556%
  tasselHeightPct: (95 / 1600) * 100, // 5.9375%

  rollHeightBasePctOfStage: (70 / 1600) * 100, // 4.375%
  /** Fully rolled cylinder height matches layout.json (654x70) right under the brass rod at rest. */
  initialRevealFrac: 0,
  /** Rolled cylinder top Y (percentage of 1600) tucked cleanly beneath the hanging cord finials at p = 0. */
  initialRollTopPct: (304 / 1600) * 100, // 19.0%
} as const;

/**
 * Sampled alpha-width curve (fraction of banner width & horizontal center) matching
 * the exact pointed chevron shape near the bottom of banner.png (y = 70%..100%).
 */
const BANNER_WIDTH_PROFILE: readonly [number, number, number][] = [
  [0.0, 0.98, 0.501],
  [0.35, 0.969, 0.5],
  [0.65, 0.98, 0.498],
  [0.7, 0.985, 0.498],
  [0.75, 0.893, 0.492],
  [0.8, 0.734, 0.486],
  [0.85, 0.624, 0.488],
  [0.9, 0.472, 0.489],
  [0.95, 0.176, 0.498],
  [0.995, 0.02, 0.499],
  [1.0, 0.0, 0.499],
];

function sampleBannerWidthAndCenter(t: number): { widthRatio: number; centerRatio: number } {
  const clamped = Math.max(0, Math.min(1, t));
  for (let i = 1; i < BANNER_WIDTH_PROFILE.length; i += 1) {
    const [t1, w1, c1] = BANNER_WIDTH_PROFILE[i];
    if (clamped <= t1) {
      const [t0, w0, c0] = BANNER_WIDTH_PROFILE[i - 1];
      const u = (clamped - t0) / Math.max(0.0001, t1 - t0);
      return {
        widthRatio: w0 + (w1 - w0) * u,
        centerRatio: c0 + (c1 - c0) * u,
      };
    }
  }
  const [, wLast, cLast] = BANNER_WIDTH_PROFILE[BANNER_WIDTH_PROFILE.length - 1];
  return { widthRatio: wLast, centerRatio: cLast };
}

/** Occasional gentle pink bougainvillea petals drifting in the evening sky. */
const AMBIENT_PETALS = [
  { id: 1, left: '16%', delay: '0.6s', variant: 'petal-a', size: 12 },
  { id: 2, left: '42%', delay: '4.4s', variant: 'petal-b', size: 10 },
  { id: 3, left: '78%', delay: '2.1s', variant: 'petal-a', size: 13 },
  { id: 4, left: '62%', delay: '7.5s', variant: 'petal-b', size: 11 },
  { id: 5, left: '26%', delay: '10.2s', variant: 'petal-a', size: 10 },
] as const;

const SoftBougainvilleaPetal: React.FC<{ size: number }> = ({ size }) => {
  const gradId = useId();
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 28 20" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="2" y1="14" x2="26" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#df587d" />
          <stop offset="55%" stopColor="#f38ba8" />
          <stop offset="100%" stopColor="#ffd7e2" />
        </linearGradient>
      </defs>
      <path
        d="M2.2 13.5C5.2 6.4 13.5 2.4 25.4 4.1C21.8 11.4 14.5 16.9 3.6 15.8C2.6 15.7 1.8 14.5 2.2 13.5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

function preloadAndDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    const finish = () => resolve();
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
      return;
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
  });
}

/**
 * Full-screen Thank You closing section built strictly to the 900x1600 painted composition:
 * - Stationary dusk hillside, bougainvillea blossoms, sunset church & wooden fence.
 * - Fixed golden hanging cord & rod finials anchored in original canvas coordinates.
 * - Rolled cloth unspools downward under gravity over ~1.6s using animated clip-path (never scaleY),
 *   gradually reducing cylinder diameter & width along the chevron bottom taper, followed by a
 *   subtle cloth settle wave, pendulum-swinging tassel, and calm gentle breeze.
 */
export const ThankYouSection: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const clothRigRef = useRef<HTMLDivElement>(null);
  const bannerClipRef = useRef<HTMLDivElement>(null);
  const clothSheenRef = useRef<HTMLDivElement>(null);
  const rollWrapRef = useRef<HTMLDivElement>(null);
  const rollInnerRef = useRef<HTMLDivElement>(null);
  const rollWeaveRef = useRef<HTMLDivElement>(null);
  const tasselWrapRef = useRef<HTMLDivElement>(null);

  const [assetsReady, setAssetsReady] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const isInViewRef = useRef(false);
  isInViewRef.current = isInView;
  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const ambientTweensRef = useRef<gsap.core.Tween[]>([]);

  // Preload & decode all 5 layer assets before triggering reveals to prevent image flicker
  useEffect(() => {
    let active = true;
    Promise.all(Object.values(THANK_YOU_ASSETS).map(preloadAndDecode)).then(() => {
      if (active) setAssetsReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Pause continuous ambient motion when scrolled offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    ambientTweensRef.current.forEach((tween) => {
      if (!isInView || prefersReducedMotion) {
        tween.pause();
      } else {
        tween.resume();
      }
    });
  }, [isInView, prefersReducedMotion]);

  // Coordinate ScrollTrigger unroll animation & ambient settling once assets decode
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const clothRig = clothRigRef.current;
    const bannerClip = bannerClipRef.current;
    const clothSheen = clothSheenRef.current;
    const rollWrap = rollWrapRef.current;
    const rollInner = rollInnerRef.current;
    const rollWeave = rollWeaveRef.current;
    const tasselWrap = tasselWrapRef.current;

    if (!section || !clothRig || !bannerClip || !rollWrap || !rollInner || !tasselWrap) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const applyUnrollState = (frac: number) => {
      const t = Math.max(STAGE.initialRevealFrac, Math.min(1, frac));
      const clipBottomPct = Math.max(0, (1 - t) * 100);
      const insetStr = `inset(0px 0px ${clipBottomPct.toFixed(3)}% 0px)`;
      bannerClip.style.clipPath = insetStr;
      (bannerClip.style as CSSStyleDeclaration & { webkitClipPath?: string }).webkitClipPath = insetStr;

      // Active reveal line inside 900x1600 canvas percentages
      const revealCanvasYPct = STAGE.bannerTopPct + STAGE.bannerHeightPct * t;
      const { widthRatio, centerRatio } = sampleBannerWidthAndCenter(t);

      // Diameter tapers smoothly as cloth leaves the roll
      const progressNorm = Math.max(
        0,
        (t - STAGE.initialRevealFrac) / (1 - STAGE.initialRevealFrac),
      );
      const diameterScale = Math.max(0.22, 1.06 - 0.84 * Math.pow(progressNorm, 0.85));
      const endFade = t > 0.945 ? Math.max(0, (1 - t) / 0.055) : 1;

      const rollCenterXPct = STAGE.bannerLeftPct + STAGE.bannerWidthPct * centerRatio;
      const rollWidthPct = STAGE.bannerWidthPct * Math.max(0.02, widthRatio);
      const rollHeightPct = STAGE.rollHeightBasePctOfStage * diameterScale;

      // At p=0, keep cylinder nestled directly beneath brass rod finials; smoothly track the lower reveal edge once moving
      const seamBlend = Math.min(1, t / 0.08);
      const targetTrackingTop = revealCanvasYPct - rollHeightPct * 0.48;
      const rollTopPct =
        STAGE.initialRollTopPct + (targetTrackingTop - STAGE.initialRollTopPct) * seamBlend;

      gsap.set(rollWrap, {
        top: `${rollTopPct.toFixed(3)}%`,
        left: `${(rollCenterXPct - rollWidthPct * 0.5).toFixed(3)}%`,
        width: `${rollWidthPct.toFixed(3)}%`,
        height: `${rollHeightPct.toFixed(3)}%`,
        opacity: endFade,
        force3D: true,
      });

      // Subtle cylindrical roll curvature + vertical weave spin while unspooling
      const curveRotX = -10 * (1 - progressNorm * 0.5);
      gsap.set(rollInner, {
        rotationX: curveRotX,
        force3D: true,
      });

      if (rollWeave) {
        rollWeave.style.backgroundPositionY = `${(progressNorm * 280).toFixed(1)}px`;
      }
    };

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        bannerClip.style.clipPath = 'inset(0px 0px 0px 0px)';
        (bannerClip.style as CSSStyleDeclaration & { webkitClipPath?: string }).webkitClipPath =
          'inset(0px 0px 0px 0px)';
        gsap.set(rollWrap, { opacity: 0 });
        gsap.set(tasselWrap, { opacity: 1, scale: 1, rotation: 0 });
        gsap.set(clothRig, { rotationX: 0, rotationZ: 0, skewX: 0 });
        if (clothSheen) gsap.set(clothSheen, { opacity: 0 });
        return;
      }

      // 1. Initial rolled-up state underneath golden rod: banner content & tassel hidden
      applyUnrollState(STAGE.initialRevealFrac);
      gsap.set(tasselWrap, {
        opacity: 0,
        scale: 0.82,
        rotation: -4,
        transformOrigin: '50% 6%',
        force3D: true,
      });
      gsap.set(clothRig, {
        transformOrigin: '50% 2.4%',
        transformPerspective: 1100,
        rotationX: 0,
        rotationZ: 0,
        skewX: 0,
        force3D: true,
      });
      if (clothSheen) {
        gsap.set(clothSheen, { opacity: 0, xPercent: -30, yPercent: -12 });
      }

      const unrollState = { frac: STAGE.initialRevealFrac };

      const master = gsap
        .timeline({
          paused: true,
          delay: 0.2,
          onComplete: () => {
            // Seamless transition into calm, continuous breeze & gentle tassel sway
            ambientTweensRef.current.forEach((t) => t.kill());
            ambientTweensRef.current = [];

            const clothBreezeRot = gsap.to(clothRig, {
              rotationZ: 0.32,
              skewX: 0.24,
              duration: 3.8,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
            const clothBreezeDepth = gsap.to(clothRig, {
              rotationX: 1.35,
              duration: 4.5,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
            const tasselBreeze = gsap.to(tasselWrap, {
              rotation: 1.85,
              duration: 2.9,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });

            ambientTweensRef.current.push(clothBreezeRot, clothBreezeDepth, tasselBreeze);
            if (!isInViewRef.current) {
              ambientTweensRef.current.forEach((t) => t.pause());
            }
          },
        })
        .timeScale(1.38);
      masterTlRef.current = master;

      // 2. Gravity unroll (~2.20s): C1-continuous acceleration -> natural deceleration cushion at tip
      //    power2.in (0..1.48s -> 0.673) matches slope of power2.out (1.48..2.20s -> 1.0) cleanly
      const span = 1 - STAGE.initialRevealFrac;
      const midFrac = STAGE.initialRevealFrac + span * 0.6727;

      master
        .to(
          unrollState,
          {
            frac: midFrac,
            duration: 1.48,
            ease: 'power2.in',
            onUpdate: () => applyUnrollState(unrollState.frac),
          },
          0,
        )
        .to(
          unrollState,
          {
            frac: 1,
            duration: 0.72,
            ease: 'power2.out',
            onUpdate: () => applyUnrollState(unrollState.frac),
          },
          1.48,
        );

      // Subtle downward cloth tension flex during drop, relaxing smoothly as bottom tip settles
      master
        .to(
          clothRig,
          { rotationX: 1.6, rotationZ: -0.25, duration: 1.15, ease: 'power1.inOut' },
          0.18,
        )
        .to(
          clothRig,
          { rotationX: -1.1, rotationZ: 0.36, skewX: 0.35, duration: 0.72, ease: 'sine.out' },
          1.9,
        )
        .to(
          clothRig,
          { rotationX: 0.4, rotationZ: -0.18, skewX: -0.16, duration: 0.62, ease: 'sine.inOut' },
          2.62,
        )
        .to(
          clothRig,
          { rotationX: 0, rotationZ: 0, skewX: 0, duration: 0.55, ease: 'sine.out' },
          3.24,
        );

      // Subtle diagonal evening light ripple drifting once down the unfurling cloth
      if (clothSheen) {
        master
          .to(clothSheen, { opacity: 0.14, duration: 0.55, ease: 'sine.out' }, 1.6)
          .to(
            clothSheen,
            { xPercent: 45, yPercent: 28, opacity: 0, duration: 1.45, ease: 'power1.inOut' },
            1.75,
          );
      }

      // 3. Final settling: tassel emerges cleanly beneath pointed tip with damped pendulum swing
      master
        .to(
          tasselWrap,
          { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' },
          2.05,
        )
        .to(tasselWrap, { rotation: 6.4, duration: 0.36, ease: 'sine.out' }, 2.08)
        .to(tasselWrap, { rotation: -4.2, duration: 0.42, ease: 'sine.inOut' }, 2.44)
        .to(tasselWrap, { rotation: 2.4, duration: 0.42, ease: 'sine.inOut' }, 2.86)
        .to(tasselWrap, { rotation: -1.4, duration: 0.46, ease: 'sine.inOut' }, 3.28);

      ScrollTrigger.create({
        trigger: section,
        start: 'top 18%',
        once: true,
        refreshPriority: -2,
        onEnter: () => master.play(),
        onRefresh: (self) => {
          if (self.progress > 0 && master.progress() === 0 && !master.isActive()) {
            master.play();
          }
        },
      });
    }, section);

    if (assetsReady) {
      ScrollTrigger.refresh();
    }

    return () => {
      ambientTweensRef.current.forEach((t) => t.kill());
      ambientTweensRef.current = [];
      masterTlRef.current = null;
      ctx.revert();
    };
  }, [assetsReady, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="thank-you"
      aria-label="Thank You closing blessing"
      className={`thank-you-section relative isolate z-[27] -mt-7 h-[100svh] min-h-[100svh] w-full overflow-hidden bg-[#f4b7c7] select-none ${
        isInView ? '' : 'is-paused'
      }`}
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.45) 14px, #000 30px, #000 100%)',
        maskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.45) 14px, #000 30px, #000 100%)',
      }}
    >
      {/* Size container locks full 100svh height across viewports while child keeps exact 9:16 proportions */}
      <div className="relative h-[100svh] min-h-[100svh] w-full overflow-hidden [container-type:size]">
        {/* Subtle upper edge atmospheric kiss linking cleanly beneath WeddingTimeline lakeside */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-10"
          style={{
            background:
              'linear-gradient(to bottom, rgba(248, 224, 212, 0.55) 0%, rgba(248, 224, 212, 0) 100%)',
          }}
        />

        {/* Proportional 9:16 (900x1600) Cover Stage — zero stretch, centered seamlessly at any screen height */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[max(100cqh,177.7778cqw)] w-[max(100cqw,56.25cqh)] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          {/* Layer 1: Stationary Dusk Hillside, Blossoms & White Church */}
          <img
            src={THANK_YOU_ASSETS.background}
            alt="Dusk bougainvillea hillside overlooking sunlit valley and chapel"
            draggable={false}
            className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill"
          />

        {/* Layer 2: Fixed Golden Hanging Rope, Rosette Nail & Rod Finials (above banner corners) */}
        <img
          src={THANK_YOU_ASSETS.hanger}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            left: `${STAGE.hangerLeftPct}%`,
            top: `${STAGE.hangerTopPct}%`,
            width: `${STAGE.hangerWidthPct}%`,
            height: `${STAGE.hangerHeightPct}%`,
          }}
          className="pointer-events-none absolute z-[30] max-w-none select-none object-fill"
        />

        {/* Layer 3: Hung Cloth Rig (anchored permanently at the golden rod for subtle wind settle & sway) */}
        <div ref={clothRigRef} className="pointer-events-none absolute inset-0 z-[20]">
          {/* Banner Artwork Revealed Top-to-Bottom by Animated Clip-Path (Zero scaleY stretching) */}
          <div
            aria-hidden="false"
            className="pointer-events-none absolute inset-0"
            style={{ filter: 'drop-shadow(0 12px 8px rgba(72, 22, 30, 0.13))' }}
          >
            <div
              ref={bannerClipRef}
              style={{
                left: `${STAGE.bannerLeftPct}%`,
                top: `${STAGE.bannerTopPct}%`,
                width: `${STAGE.bannerWidthPct}%`,
                height: `${STAGE.bannerHeightPct}%`,
                clipPath: `inset(0px 0px ${((1 - STAGE.initialRevealFrac) * 100).toFixed(3)}% 0px)`,
                WebkitClipPath: `inset(0px 0px ${((1 - STAGE.initialRevealFrac) * 100).toFixed(3)}% 0px)`,
              }}
              className="pointer-events-none absolute overflow-hidden"
            >
              <img
                src={THANK_YOU_ASSETS.banner}
                alt="Thank You — for being a part of our special day and showering us with your love, blessings and warm wishes. Your presence made our celebration truly memorable."
                draggable={false}
                className="pointer-events-none block h-full w-full select-none object-fill"
              />

              {/* Soft cloth light ripple traveling gently during settle */}
              <div
                ref={clothSheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1/3 opacity-0 mix-blend-soft-light"
                style={{
                  background:
                    'linear-gradient(125deg, transparent 28%, rgba(255, 248, 236, 0.85) 48%, transparent 68%)',
                }}
              />
            </div>
          </div>

          {/* Cylindrical Rolled Cloth Tracking the Active Unroll Seam, Tapering Diameter & Pointed Tip Width */}
          <div
            ref={rollWrapRef}
            aria-hidden="true"
            style={{
              left: `${STAGE.bannerLeftPct}%`,
              top: `${STAGE.initialRollTopPct}%`,
              width: `${STAGE.bannerWidthPct}%`,
              height: `${STAGE.rollHeightBasePctOfStage}%`,
              perspective: '600px',
            }}
            className="pointer-events-none absolute z-[25] drop-shadow-[0_7px_12px_rgba(68,20,30,0.34)]"
          >
            <div
              ref={rollInnerRef}
              className="relative h-full w-full overflow-hidden rounded-full will-change-transform"
            >
              <img
                src={THANK_YOU_ASSETS.rolledCloth}
                alt=""
                draggable={false}
                className="block h-full w-full select-none object-fill"
              />
              {/* Subtle rolling weave texture & 3D cylindrical highlights */}
              <div
                ref={rollWeaveRef}
                className="ty-roll-weave-scroll pointer-events-none absolute inset-0 opacity-65 mix-blend-overlay"
              />
              <div className="ty-roll-cylinder-shading pointer-events-none absolute inset-0" />
            </div>
          </div>

          {/* Golden Bottom Tassel Revealed at Pointed Tip with Pendulum Swing Around Top Hook */}
          <div
            ref={tasselWrapRef}
            aria-hidden="true"
            style={{
              left: `${STAGE.tasselLeftPct}%`,
              top: `${STAGE.tasselTopPct}%`,
              width: `${STAGE.tasselWidthPct}%`,
              height: `${STAGE.tasselHeightPct}%`,
            }}
            className="pointer-events-none absolute z-[18] will-change-transform"
          >
            <img
              src={THANK_YOU_ASSETS.tassel}
              alt=""
              draggable={false}
              className="block h-full w-full select-none object-fill"
            />
          </div>
        </div>

        {/* Layer 4: Subtle Occasional Drifting Pink Petals in Breeze */}
        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[35] overflow-hidden">
            {AMBIENT_PETALS.map((petal) => (
              <div
                key={petal.id}
                className={`ty-${petal.variant} absolute top-[-5%]`}
                style={{ left: petal.left, animationDelay: petal.delay }}
              >
                <SoftBougainvilleaPetal size={petal.size} />
              </div>
            ))}
          </div>
        )}
        </div>
      </div>
    </section>
  );
};

export default ThankYouSection;
