import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export interface SaveTheDatePullRopeProps {
  /** Called continuously on every GSAP progress tick (0 = closed, 1 = opened). */
  onProgressUpdate: (progress: number) => void;
  /** Fires right when opening animation triggers (65% threshold crossed, tapped, or key press). */
  onOpenStart: () => void;
  /** Fires when the opening animation reaches full open state (progress === 1). */
  onOpenComplete: () => void;
  /** Triggers subtle settling bounce on cloth + rope. */
  onSettleImpulse: (strength: number) => void;
  /** Respects user prefers-reduced-motion setting. */
  reducedMotion: boolean;
}

const CORD_IMG = '/invitation-22/assets/save-the-date/golden-cord.webp';
const TASSEL_IMG = '/invitation-22/assets/save-the-date/golden-tassel.webp';

const MAX_DRAG_PX = 140;
const TRIGGER_THRESHOLD = 0.65;
const OPEN_DURATION_S = 1.7;

/**
 * Interactive left-side braided golden rope & tassel component driven by GSAP.
 * - Uses separate golden cord and crimson-gold tassel WebP layers.
 * - Follows vertical drag in real time, preventing page scroll ONLY while dragging.
 * - Snaps cleanly back if released before 65% threshold; completes in 1.7s once passed or tapped.
 * - Remains tucked at top-left with a gentle natural pendulum settle after opening.
 */
export const SaveTheDatePullRope: React.FC<SaveTheDatePullRopeProps> = ({
  onProgressUpdate,
  onOpenStart,
  onOpenComplete,
  onSettleImpulse,
  reducedMotion,
}) => {
  const pivotRef = useRef<HTMLDivElement>(null);
  const cordRef = useRef<HTMLImageElement>(null);
  const tasselRef = useRef<HTMLDivElement>(null);
  const tasselBodyRef = useRef<HTMLDivElement>(null);
  const swingTweenRef = useRef<gsap.core.Tween | null>(null);
  const tugTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);

  const dragStateRef = useRef({
    isDragging: false,
    startY: 0,
    startProgress: 0,
    didMove: false,
    progress: 0,
    isOpened: false,
    isAnimatingOpen: false,
  });

  const [uiState, setUiState] = useState<'idle' | 'dragging' | 'opening' | 'opened'>('idle');

  // Sync visual DOM layers from a single GSAP-driven progress value (0..1)
  const applyVisualProgress = useCallback(
    (p: number, dragStretchPx = 0) => {
      const clamped = Math.max(0, Math.min(1, p));
      dragStateRef.current.progress = clamped;
      onProgressUpdate(clamped);

      // Resting cord length from brass pulley = 104px; extends while dragging, gathers to 30px at pulley once opened
      const openGatherOffset = dragStateRef.current.isDragging
        ? 0
        : Math.pow(clamped, 1.1) * 74;
      const cordPx = Math.max(28, 104 + dragStretchPx * 0.58 - openGatherOffset);

      if (cordRef.current) {
        gsap.set(cordRef.current, { height: cordPx, force3D: true });
      }
      if (tasselRef.current) {
        gsap.set(tasselRef.current, { y: cordPx - 4, force3D: true });
      }
    },
    [onProgressUpdate],
  );

  // Start lively natural pendulum swing + periodic gentle downward pull invite via GSAP
  useEffect(() => {
    const pivot = pivotRef.current;
    const tasselBody = tasselBodyRef.current;
    const cord = cordRef.current;
    const tasselWrap = tasselRef.current;
    if (!pivot || reducedMotion) return;

    gsap.set(pivot, { rotation: -4.2, transformOrigin: 'top center', force3D: true });
    const swingTween = gsap.to(pivot, {
      rotation: 4.2,
      duration: 1.65,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    swingTweenRef.current = swingTween;

    const tugTl = gsap.timeline({ repeat: -1, repeatDelay: 1.6 });
    if (cord && tasselWrap && tasselBody) {
      tugTl
        .to(cord, { height: 113, duration: 0.42, ease: 'power2.inOut' }, 0)
        .to(tasselWrap, { y: 109, duration: 0.42, ease: 'power2.inOut' }, 0)
        .to(tasselBody, { rotation: -5, duration: 0.38, ease: 'power1.inOut' }, 0.05)
        .to(cord, { height: 104, duration: 0.72, ease: 'elastic.out(1, 0.42)' }, 0.44)
        .to(tasselWrap, { y: 100, duration: 0.72, ease: 'elastic.out(1, 0.42)' }, 0.44)
        .to(tasselBody, { rotation: 3.5, duration: 0.55, ease: 'sine.inOut' }, 0.44)
        .to(tasselBody, { rotation: 0, duration: 0.6, ease: 'sine.out' }, 1.0);
    }
    tugTimelineRef.current = tugTl;

    return () => {
      swingTween.kill();
      tugTl.kill();
      swingTweenRef.current = null;
      tugTimelineRef.current = null;
    };
  }, [reducedMotion]);

  // Initial sync at progress = 0 (or 1 if reduced motion skips closed wait? Wait: reducedMotion opens immediately or allows instant open on tap)
  useEffect(() => {
    applyVisualProgress(0, 0);
  }, [applyVisualProgress]);

  // Lock page scroll ONLY while user is actively dragging the rope
  useEffect(() => {
    if (uiState !== 'dragging') return;
    const preventScroll = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };
    window.addEventListener('touchmove', preventScroll, { passive: false });
    return () => {
      window.removeEventListener('touchmove', preventScroll);
    };
  }, [uiState]);

  const completeOpeningAnimation = useCallback(
    (fromProgress: number) => {
      const ds = dragStateRef.current;
      if (ds.isOpened || ds.isAnimatingOpen) return;
      ds.isAnimatingOpen = true;
      setUiState('opening');
      onOpenStart();

      tugTimelineRef.current?.kill();
      swingTweenRef.current?.pause();
      progressTweenRef.current?.kill();
      const proxy = { p: fromProgress, stretch: fromProgress * 56 };
      const remaining = Math.max(0.35, 1 - fromProgress * 0.55);
      const duration = reducedMotion ? 0.05 : OPEN_DURATION_S * remaining;

      progressTweenRef.current = gsap.to(proxy, {
        p: 1,
        stretch: 0,
        duration,
        ease: 'power2.inOut',
        onUpdate: () => {
          applyVisualProgress(proxy.p, proxy.stretch);
        },
        onComplete: () => {
          ds.isAnimatingOpen = false;
          ds.isOpened = true;
          ds.progress = 1;
          setUiState('opened');
          applyVisualProgress(1, 0);
          onSettleImpulse(reducedMotion ? 0 : 1);
          onOpenComplete();

          // Gentle rope settling swing after reaching top gather
          if (pivotRef.current && !reducedMotion) {
            gsap.fromTo(
              pivotRef.current,
              { rotation: -5.5 },
              {
                rotation: 2.2,
                duration: 1.1,
                ease: 'elastic.out(1, 0.45)',
              },
            );
          }
        },
      });
    },
    [applyVisualProgress, onOpenComplete, onOpenStart, onSettleImpulse, reducedMotion],
  );

  const springReturnToClosed = useCallback(
    (fromProgress: number) => {
      const ds = dragStateRef.current;
      tugTimelineRef.current?.kill();
      swingTweenRef.current?.pause();
      progressTweenRef.current?.kill();
      const proxy = { p: fromProgress, stretch: fromProgress * 54 };

      progressTweenRef.current = gsap.to(proxy, {
        p: 0,
        stretch: 0,
        duration: reducedMotion ? 0.05 : 0.52,
        ease: 'power3.out',
        onUpdate: () => {
          applyVisualProgress(proxy.p, proxy.stretch);
        },
        onComplete: () => {
          ds.progress = 0;
          setUiState('idle');
          onSettleImpulse(reducedMotion ? 0 : 0.42);
          tugTimelineRef.current?.restart();
        },
      });
    },
    [applyVisualProgress, onSettleImpulse, reducedMotion],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const ds = dragStateRef.current;
    if (ds.isOpened || ds.isAnimatingOpen) return;

    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    progressTweenRef.current?.kill();

    ds.isDragging = true;
    ds.startY = e.clientY;
    ds.startProgress = ds.progress;
    ds.didMove = false;
    setUiState('dragging');
    swingTweenRef.current?.pause();
    tugTimelineRef.current?.pause();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const ds = dragStateRef.current;
    if (!ds.isDragging) return;

    const dy = e.clientY - ds.startY;
    if (Math.abs(dy) > 5) {
      ds.didMove = true;
    }

    const rawP = ds.startProgress + Math.max(0, dy) / MAX_DRAG_PX;
    const clampedP = Math.max(0, Math.min(1, rawP));
    const stretch = Math.min(68, Math.max(0, dy * 0.45));

    // Smooth finger-synced tilt on rope
    if (pivotRef.current) {
      gsap.set(pivotRef.current, { rotation: Math.max(-4, Math.min(4, -clampedP * 2.5)) });
    }
    applyVisualProgress(clampedP, stretch);
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const ds = dragStateRef.current;
    if (!ds.isDragging) return;
    ds.isDragging = false;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already cleared
    }

    swingTweenRef.current?.resume();

    if (ds.progress >= TRIGGER_THRESHOLD) {
      completeOpeningAnimation(ds.progress);
    } else if (!ds.didMove && e.type !== 'pointercancel') {
      // Accessible single tap completes opening cleanly
      completeOpeningAnimation(0.08);
    } else {
      springReturnToClosed(ds.progress);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const ds = dragStateRef.current;
    if (ds.isOpened || ds.isAnimatingOpen) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      completeOpeningAnimation(0.08);
    }
  };

  return (
    <div
      className="pointer-events-none absolute left-[8.99%] top-[9.4%] z-[23] h-[88%] w-[68px] -translate-x-1/2"
      aria-label="Interactive golden pull rope"
    >
      {/* Top Pulley Anchor Pivot + Crisp Bright Golden Cord & Tassel (No Glow Halo) */}
      <div
        ref={pivotRef}
        className="relative flex w-full flex-col items-center will-change-transform"
        style={{
          transformOrigin: 'top center',
          filter: 'brightness(1.2) saturate(1.14) contrast(1.04)',
        }}
      >
        <img
          ref={cordRef}
          src={CORD_IMG}
          alt=""
          draggable={false}
          aria-hidden="true"
          style={{
            height: 104,
            filter: 'drop-shadow(0 3px 6px rgba(24, 6, 8, 0.36))',
          }}
          className="w-[clamp(9px,2.7cqw,12px)] select-none object-fill will-change-transform"
        />

        <div
          ref={tasselRef}
          className="absolute top-0 flex flex-col items-center will-change-transform"
          style={{ transform: 'translate3d(0, 100px, 0)' }}
        >
          <div ref={tasselBodyRef} style={{ transformOrigin: 'top center' }}>
            <img
              src={TASSEL_IMG}
              alt=""
              draggable={false}
              aria-hidden="true"
              style={{
                filter: 'drop-shadow(0 5px 8px rgba(24, 6, 8, 0.4))',
              }}
              className="relative z-10 h-auto w-[clamp(36px,10.2cqw,44px)] select-none"
            />
          </div>

          {/* Drag / Tap Hitbox Attached to the Tassel (scroll-locked ONLY while dragged) */}
          {uiState !== 'opened' && (
            <button
              type="button"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              onKeyDown={handleKeyDown}
              aria-label="Drag downwards or tap the golden rope and tassel to lift the silk curtain and reveal the wedding date"
              className={`pointer-events-auto absolute -top-6 h-[118px] w-[72px] touch-none rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe8a3] ${
                uiState === 'dragging' ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
};
