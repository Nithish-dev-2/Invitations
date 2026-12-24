import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type AnimationPlaybackControls,
  type PanInfo,
} from 'framer-motion';
import pullRopeImg from '../assets/opening/pull-rope.png';
import { WEDDING_DETAILS } from '../weddingDetails';

interface PullTasselCordProps {
  /** Called once the guest pulls the rope past threshold or activates it via tap/keyboard. */
  onOpenTrigger: () => void;
  /** Unlocks background wedding audio synchronously during user pull/tap interaction. */
  onUnlockAudio?: () => void;
  /** True once the opening transition has started. */
  isOpened: boolean;
  /** Gates the initial rope drop until all site assets finish preloading. */
  canDrop?: boolean;
  /** Respects prefers-reduced-motion. */
  reducedMotion: boolean;
  /** Delay after canDrop becomes true before the drop-in from the top of the screen begins. */
  dropDelayMs?: number;
}

const TRIGGER_THRESHOLD_PX = 52;
const MAX_PULL_PX = 104;

/**
 * Interactive pull-to-open silk rope & tassel using Framer Motion.
 * On first mount, drops from above the top of the screen under gravity,
 * catches taut with a weighted spring bounce & damped pendulum swing,
 * then transitions into a continuous gentle breeze sway and downward drag.
 */
export const PullTasselCord: React.FC<PullTasselCordProps> = ({
  onOpenTrigger,
  onUnlockAudio,
  isOpened,
  canDrop = true,
  reducedMotion,
  dropDelayMs = 900,
}) => {
  const effectiveDelayMs = reducedMotion ? 0 : Math.max(0, dropDelayMs);
  const startImmediate = canDrop && effectiveDelayMs === 0;

  const dragY = useMotionValue(0);
  const dropY = useMotionValue(startImmediate ? 0 : -680);
  const idleBobY = useMotionValue(0);
  const catchScaleY = useMotionValue(1);
  const catchScaleX = useMotionValue(1);
  const pendulumRotate = useMotionValue(0);

  const [isDragging, setIsDragging] = useState(false);
  const [isPastThreshold, setIsPastThreshold] = useState(false);
  const [ropeImgReady, setRopeImgReady] = useState(false);
  const [ropeImgError, setRopeImgError] = useState(false);
  const [isConcealed, setIsConcealed] = useState(!startImmediate);
  const [hasDropped, setHasDropped] = useState(startImmediate);
  const [calloutReady, setCalloutReady] = useState(startImmediate);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const pivotRef = useRef<HTMLDivElement>(null);

  const hasTriggeredRef = useRef(false);
  const didDragRef = useRef(false);
  const wasDraggingRef = useRef(false);
  const dropStartedRef = useRef(startImmediate);
  const openTimerRef = useRef<number | null>(null);
  const swayAnimRef = useRef<AnimationPlaybackControls | null>(null);
  const bobAnimRef = useRef<AnimationPlaybackControls | null>(null);

  // Follow shift for the callout prompt while pulling
  const promptOffsetY = useTransform(dragY, [0, MAX_PULL_PX], [0, 32]);
  const promptOpacity = useTransform(
    dragY,
    [0, TRIGGER_THRESHOLD_PX, MAX_PULL_PX],
    [0.92, 1, 0.72],
  );

  useEffect(() => {
    hasTriggeredRef.current = isOpened;
  }, [isOpened]);

  // Preload & decode the rope asset cleanly
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = pullRopeImg;

    const markReady = () => {
      if (!cancelled) setRopeImgReady(true);
    };
    const markError = () => {
      if (!cancelled) setRopeImgError(true);
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(markReady, markReady);
      } else {
        markReady();
      }
    };
    img.onerror = markError;

    return () => {
      cancelled = true;
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const startGentleIdleSway = useCallback(() => {
    swayAnimRef.current?.stop();
    bobAnimRef.current?.stop();
    if (reducedMotion) {
      pendulumRotate.set(0);
      idleBobY.set(0);
      return;
    }

    swayAnimRef.current = animate(pendulumRotate, [-1.75, 1.85, -1.75], {
      duration: 4.6,
      repeat: Infinity,
      ease: 'easeInOut',
    });

    bobAnimRef.current = animate(idleBobY, [-1.5, 2.5, -1.5], {
      duration: 3.6,
      repeat: Infinity,
      ease: 'easeInOut',
    });
  }, [idleBobY, pendulumRotate, reducedMotion]);

  // First-time drop-in from above the top edge once preloading completes (canDrop)
  useEffect(() => {
    if (!canDrop) return;

    if (reducedMotion || effectiveDelayMs === 0) {
      dropStartedRef.current = true;
      dropY.set(0);
      catchScaleY.set(1);
      catchScaleX.set(1);
      setIsConcealed(false);
      setHasDropped(true);
      setCalloutReady(true);
      startGentleIdleSway();
      return () => {
        swayAnimRef.current?.stop();
        bobAnimRef.current?.stop();
      };
    }

    // Wait until rope asset is ready (or errored into fallback) before starting first drop
    if (!ropeImgReady && !ropeImgError) return;
    if (dropStartedRef.current) return;

    let cancelled = false;
    let fallControls: AnimationPlaybackControls | null = null;
    let bounceControls: AnimationPlaybackControls | null = null;
    let stretchControls: AnimationPlaybackControls | null = null;
    let widthStretchControls: AnimationPlaybackControls | null = null;

    const delayTimer = window.setTimeout(() => {
      if (cancelled) return;
      dropStartedRef.current = true;

      // Measure exact pixel distance needed so the tassel starts completely above the top edge
      const stageWidth = stageWrapRef.current?.clientWidth || 390;
      const pivotHeight = pivotRef.current?.offsetHeight || stageWidth * 0.8789;
      const pivotTop = pivotRef.current?.offsetTop ?? 0;
      const concealedStartY = -(Math.max(300, pivotTop + pivotHeight + 36));

      dropY.set(concealedStartY);
      pendulumRotate.set(1.8);
      setIsConcealed(false);

      // Phase 1: Accelerate downward under gravity
      fallControls = animate(dropY, 6, {
        duration: 0.39,
        ease: [0.55, 0.04, 0.95, 0.56],
        onComplete: () => {
          if (cancelled) return;

          // Phase 2: Taut catch — weighted elastic bounce + cord tension snap + damped pendulum swing
          bounceControls = animate(dropY, 0, {
            type: 'spring',
            stiffness: 310,
            damping: 11,
            mass: 0.95,
            velocity: 560,
          });

          stretchControls = animate(catchScaleY, [1.045, 0.955, 1.02, 1], {
            duration: 0.58,
            ease: 'easeOut',
          });
          widthStretchControls = animate(catchScaleX, [0.965, 1.035, 0.99, 1], {
            duration: 0.58,
            ease: 'easeOut',
          });

          // Natural damped catch whip settling seamlessly into gentle breeze sway + float
          swayAnimRef.current?.stop();
          bobAnimRef.current?.stop();
          swayAnimRef.current = animate(
            pendulumRotate,
            [1.8, -4.2, 2.9, -1.9, 1.3, -1.75],
            {
              duration: 3.1,
              ease: ['easeOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut'],
              onComplete: () => {
                if (!cancelled) {
                  startGentleIdleSway();
                }
              },
            },
          );
          bobAnimRef.current = animate(idleBobY, [0, 3, -1.2, 1.2, -1.5], {
            duration: 2.2,
            ease: 'easeInOut',
          });

          setHasDropped(true);
          setCalloutReady(true);
        },
      });
    }, effectiveDelayMs);

    return () => {
      cancelled = true;
      window.clearTimeout(delayTimer);
      fallControls?.stop();
      bounceControls?.stop();
      stretchControls?.stop();
      widthStretchControls?.stop();
      swayAnimRef.current?.stop();
      bobAnimRef.current?.stop();
    };
  }, [
    canDrop,
    catchScaleX,
    catchScaleY,
    dropY,
    effectiveDelayMs,
    idleBobY,
    pendulumRotate,
    reducedMotion,
    ropeImgError,
    ropeImgReady,
    startGentleIdleSway,
  ]);

  // Pause idle sway & bob while dragging and smoothly resume when released without opening
  useEffect(() => {
    if (!hasDropped) return;

    if (isDragging) {
      wasDraggingRef.current = true;
      swayAnimRef.current?.stop();
      bobAnimRef.current?.stop();
      swayAnimRef.current = animate(pendulumRotate, 0, {
        duration: 0.3,
        ease: 'easeOut',
      });
      bobAnimRef.current = animate(idleBobY, 0, {
        duration: 0.25,
        ease: 'easeOut',
      });
    } else if (wasDraggingRef.current) {
      wasDraggingRef.current = false;
      if (!reducedMotion && !hasTriggeredRef.current) {
        startGentleIdleSway();
      }
    }
  }, [hasDropped, idleBobY, isDragging, pendulumRotate, reducedMotion, startGentleIdleSway]);

  const triggerOpen = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    onOpenTrigger();
  }, [onOpenTrigger]);

  useMotionValueEvent(dragY, 'change', (latest) => {
    const past = latest >= TRIGGER_THRESHOLD_PX;
    setIsPastThreshold((prev) => (prev !== past ? past : prev));
  });

  const handleDragStart = () => {
    if (isConcealed) return;
    setIsDragging(true);
    didDragRef.current = false;
  };

  const handleDrag = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.y) > 5) {
      didDragRef.current = true;
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const pulled = Math.max(dragY.get(), info.offset.y);

    if (pulled >= TRIGGER_THRESHOLD_PX) {
      setIsPastThreshold(false);
      onUnlockAudio?.();
      triggerOpen();
      return;
    }

    setIsPastThreshold(false);
  };

  const handleTapActivate = () => {
    if (isConcealed || didDragRef.current || hasTriggeredRef.current) return;

    onUnlockAudio?.();
    if (reducedMotion) {
      triggerOpen();
      return;
    }

    // Gentle tactile downward pull feedback on tap/keyboard activation
    animate(dragY, 44, {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        animate(dragY, 0, {
          type: 'spring',
          stiffness: 260,
          damping: 22,
        });
      },
    });
    openTimerRef.current = window.setTimeout(triggerOpen, 140);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isConcealed) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      didDragRef.current = false;
      handleTapActivate();
    }
  };

  const promptText = isPastThreshold
    ? WEDDING_DETAILS.opening.releasePrompt
    : WEDDING_DETAILS.opening.pullPrompt;

  return (
    <div
      ref={stageWrapRef}
      className={`pointer-events-none absolute inset-0 z-[11] overflow-hidden transition-opacity duration-75 ${
        isConcealed ? 'opacity-0' : 'opacity-100'
      }`}
      aria-label="Interactive pull rope"
    >
      {/* Top-anchored pendulum pivot for natural catch swing & gentle breeze */}
      <motion.div
        ref={pivotRef}
        style={{
          transformOrigin: '50% 0%',
          rotate: pendulumRotate,
        }}
        className="pointer-events-none absolute left-[83.2%] top-0 w-[11.4cqw] pt-[11cqw] will-change-transform"
      >
        {/* First-time gravity drop & elastic spring catch bounce wrapper */}
        <motion.div
          style={{
            transformOrigin: '50% 0%',
            y: dropY,
            scaleX: catchScaleX,
            scaleY: catchScaleY,
          }}
          className="pointer-events-none relative w-full will-change-transform"
        >
          {/* Post-fall continuous gentle vertical breeze bob wrapper */}
          <motion.div
            style={{ y: idleBobY }}
            className="pointer-events-none relative w-full will-change-transform"
          >
            {/* User draggable rope & tassel assembly */}
          <motion.div
            role="button"
            tabIndex={isConcealed ? -1 : 0}
            aria-label={
              isOpened
                ? 'Pull rope to view wedding invitation'
                : 'Pull down or tap tassel rope to open wedding invitation'
            }
            drag={isConcealed ? false : 'y'}
            dragConstraints={{ top: 0, bottom: MAX_PULL_PX }}
            dragElastic={{ top: 0.04, bottom: 0.18 }}
            dragMomentum={false}
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 320, bounceDamping: 24 }}
            style={{ y: dragY }}
            whileDrag={{ scale: 1.01 }}
            onPointerDown={() => {
              didDragRef.current = false;
            }}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            onTap={handleTapActivate}
            onKeyDown={handleKeyDown}
            className={`relative w-full select-none touch-none focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#98163E] ${
              isConcealed
                ? 'pointer-events-none'
                : isDragging
                  ? 'pointer-events-auto cursor-grabbing'
                  : 'pointer-events-auto cursor-grab'
            }`}
          >
            {/* Seamless top braided cord extension (strictly within the straight upper cord slice) */}
            {ropeImgReady && !ropeImgError && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[calc(100%-3px)] left-0 w-full overflow-hidden"
                style={{ height: '56cqw' }}
              >
                <img
                  src={pullRopeImg}
                  alt=""
                  draggable={false}
                  className="block h-auto w-full select-none"
                />
              </div>
            )}

            {/* Soft warm sunlit aura breathing gently behind the tassel once landed */}
            {hasDropped && !reducedMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.16, 0.38, 0.16], scale: [0.94, 1.08, 0.94] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-[1%] left-1/2 h-[18cqw] w-[18cqw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,228,196,0.72)_0%,rgba(255,180,174,0.28)_55%,rgba(255,180,174,0)_100%)]"
              />
            )}

            {!ropeImgError ? (
              <img
                src={pullRopeImg}
                alt="Braided silk cord with coral-pink tassel"
                draggable={false}
                decoding="async"
                onLoad={() => setRopeImgReady(true)}
                onError={() => setRopeImgError(true)}
                className={`pointer-events-none block h-auto w-full select-none [filter:drop-shadow(-2px_4px_8px_rgba(120,38,58,0.18))] transition-opacity duration-200 ${
                  ropeImgReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ) : (
              <div
                aria-hidden="true"
                className="mx-auto flex flex-col items-center"
                style={{ height: '72cqw' }}
              >
                <span className="w-[2px] flex-1 bg-gradient-to-b from-[#f3c6a8] to-[#df8976]" />
                <span className="h-[10cqw] w-[6cqw] rounded-b-full bg-gradient-to-b from-[#e86b5e] to-[#c44844]" />
              </div>
            )}

            {/* Generous invisible touch target centered over the tassel */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-[14px] bottom-[-10px] h-[28cqw] min-h-[72px] min-w-[48px]"
            />
          </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Delicate burgundy callout prompt positioned cleanly to the left of the tassel */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          calloutReady
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -6 }
        }
        transition={{ duration: reducedMotion ? 0.01 : 0.45, ease: 'easeOut' }}
        className="pointer-events-none absolute left-[74.5%] top-[71.5cqw] -translate-x-1/2"
      >
        <motion.div
          style={{ y: promptOffsetY, opacity: promptOpacity }}
          className="flex flex-col items-center text-center text-[#98163E]"
        >
          <span className="whitespace-pre-line font-['Cormorant_Garamond',Georgia,serif] text-[2.45cqw] font-semibold uppercase leading-[1.28] tracking-[0.2em] [text-shadow:0_1px_10px_rgba(255,240,242,0.85)]">
            {promptText}
          </span>
          <motion.svg
            animate={
              calloutReady && !reducedMotion && !isDragging
                ? { x: [0, 3, 0], y: [0, 2, 0] }
                : { x: 0, y: 0 }
            }
            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            className={`mt-[0.8cqw] ml-[3.2cqw] h-auto w-[6.8cqw] transition-transform duration-300 ${
              isPastThreshold ? 'translate-y-[2px] scale-105' : ''
            }`}
            viewBox="0 0 42 30"
            fill="none"
          >
            <path
              d="M 6 3 C 8 15, 20 22, 36 24"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              d="M 30 19 L 37 24.2 L 29.5 28"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      </motion.div>
    </div>
  );
};
