import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  celebrationAsset,
  preloadImage,
  type CelebrationEvent,
} from './celebrationEvents';
import { CelebrationCard } from './CelebrationCard';

const AUTO_ADVANCE_MS = 3000;

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? '82%' : '-82%',
    scale: 0.92,
    rotateY: direction > 0 ? 11 : -11,
    rotateZ: direction > 0 ? 2.4 : -2.4,
    opacity: 0.35,
    zIndex: 2,
  }),
  center: {
    x: '0%',
    scale: 1,
    rotateY: 0,
    rotateZ: 0,
    opacity: 1,
    zIndex: 2,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-64%' : '64%',
    scale: 0.9,
    rotateY: direction > 0 ? -9 : 9,
    rotateZ: direction > 0 ? -2.2 : 2.2,
    opacity: 0,
    zIndex: 1,
  }),
};

export interface UseCelebrationCarouselOptions {
  events: CelebrationEvent[];
  revealed: boolean;
  reducedMotion?: boolean;
}

/**
 * Manages 5-card celebration carousel index, transition direction, auto-advance timer,
 * touch swipe navigation, keyboard arrows, and adjacent image preloading.
 */
export function useCelebrationCarousel({
  events,
  revealed,
  reducedMotion = false,
}: UseCelebrationCarouselOptions) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const isAnimatingRef = useRef(false);
  const swipeStartXRef = useRef<number | null>(null);
  const swipeStartYRef = useRef<number | null>(null);
  const animTimerRef = useRef<number | null>(null);

  const total = events.length;
  const activeEvent = events[index];

  // Preload adjacent event illustrations for glitch-free transitions
  useEffect(() => {
    if (total === 0) return;
    void preloadImage(celebrationAsset(events[(index + 1) % total].image));
    if (revealed) {
      void preloadImage(celebrationAsset(events[(index - 1 + total) % total].image));
    }
  }, [events, index, total, revealed]);

  useEffect(() => {
    return () => {
      if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
    };
  }, []);

  const scheduleUnlock = useCallback(() => {
    if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
    animTimerRef.current = window.setTimeout(
      () => {
        isAnimatingRef.current = false;
      },
      reducedMotion ? 0 : 480,
    );
  }, [reducedMotion]);

  const go = useCallback(
    (delta: -1 | 1) => {
      if (!revealed || isAnimatingRef.current || total === 0) return;
      const next = (index + delta + total) % total;
      isAnimatingRef.current = true;
      setHasSwitched(true);
      setDirection(delta);
      setIndex(next);
      scheduleUnlock();
    },
    [revealed, index, total, scheduleUnlock],
  );

  // Reset carousel to the opening celebration cleanly whenever section resets offscreen
  useEffect(() => {
    if (!revealed) {
      if (animTimerRef.current !== null) {
        window.clearTimeout(animTimerRef.current);
        animTimerRef.current = null;
      }
      isAnimatingRef.current = false;
      setIndex(0);
      setHasSwitched(false);
    }
  }, [revealed]);

  const goTo = useCallback(
    (targetIndex: number) => {
      if (!revealed || isAnimatingRef.current || total === 0) return;
      if (targetIndex === index || targetIndex < 0 || targetIndex >= total) return;
      isAnimatingRef.current = true;
      setHasSwitched(true);
      setDirection(targetIndex > index ? 1 : -1);
      setIndex(targetIndex);
      scheduleUnlock();
    },
    [revealed, index, total, scheduleUnlock],
  );

  // Auto-advance every 3s once revealed (pauses while hovering, holding, or tab hidden)
  useEffect(() => {
    if (!revealed || total <= 1 || isPaused || reducedMotion) return;
    let timerId: number | null = null;
    const schedule = () => {
      if (timerId !== null) window.clearTimeout(timerId);
      if (document.hidden) return;
      timerId = window.setTimeout(() => {
        if (!document.hidden && !isAnimatingRef.current) {
          go(1);
        }
      }, AUTO_ADVANCE_MS);
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (timerId !== null) {
          window.clearTimeout(timerId);
          timerId = null;
        }
      } else {
        schedule();
      }
    };
    schedule();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [revealed, total, isPaused, reducedMotion, index, go]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (!revealed) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
    },
    [revealed, go],
  );

  const handleSwipeStart = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!revealed) return;
      swipeStartXRef.current = e.clientX;
      swipeStartYRef.current = e.clientY;
    },
    [revealed],
  );

  const handleSwipeEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!revealed || swipeStartXRef.current === null || swipeStartYRef.current === null) return;
      const dx = e.clientX - swipeStartXRef.current;
      const dy = e.clientY - swipeStartYRef.current;
      swipeStartXRef.current = null;
      swipeStartYRef.current = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        go(dx < 0 ? 1 : -1);
      }
    },
    [revealed, go],
  );

  return {
    index,
    total,
    direction,
    activeEvent,
    hasSwitched,
    isPaused,
    setIsPaused,
    go,
    goTo,
    handleKeyDown,
    handleSwipeStart,
    handleSwipeEnd,
  };
}

interface CelebrationCarouselProps {
  activeEvent?: CelebrationEvent;
  direction: number;
  revealed: boolean;
  hasSwitched: boolean;
  reducedMotion?: boolean;
  onPauseChange: (paused: boolean) => void;
  onSwipeStart: (e: React.PointerEvent<HTMLDivElement>) => void;
  onSwipeEnd: (e: React.PointerEvent<HTMLDivElement>) => void;
}

/**
 * Animated viewport for the 5 celebration event cards with 3D perspective slides
 * and touch/mouse horizontal swipe handling.
 */
export const CelebrationCarousel: React.FC<CelebrationCarouselProps> = ({
  activeEvent,
  direction,
  revealed,
  hasSwitched,
  reducedMotion = false,
  onPauseChange,
  onSwipeStart,
  onSwipeEnd,
}) => {
  return (
    <div
      className="pp-card-carousel-viewport"
      style={{
        pointerEvents: revealed ? 'auto' : 'none',
      }}
      onPointerEnter={() => onPauseChange(true)}
      onPointerLeave={() => onPauseChange(false)}
      onPointerDown={(e) => {
        onPauseChange(true);
        onSwipeStart(e);
      }}
      onPointerUp={(e) => {
        onSwipeEnd(e);
        onPauseChange(false);
      }}
      onPointerCancel={(e) => {
        onSwipeEnd(e);
        onPauseChange(false);
      }}
    >
      {activeEvent && (
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={activeEvent.id}
            custom={direction}
            variants={reducedMotion ? undefined : SLIDE_VARIANTS}
            initial={reducedMotion || !hasSwitched ? false : 'enter'}
            animate={reducedMotion ? undefined : 'center'}
            exit={reducedMotion ? undefined : 'exit'}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
            }
            className="pp-card-slide"
          >
            <CelebrationCard
              event={activeEvent}
              animateText={hasSwitched && !reducedMotion}
            />
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

interface CelebrationCarouselNavProps {
  events: CelebrationEvent[];
  index: number;
  revealed?: boolean;
  isPaused: boolean;
  reducedMotion?: boolean;
  onGo: (delta: -1 | 1) => void;
  onSelectIndex: (targetIndex: number) => void;
}

/**
 * Previous / next arrow controls, `1 / 5` counter, and interactive progress dots
 * rendered below the celebration card.
 */
export const CelebrationCarouselNav: React.FC<CelebrationCarouselNavProps> = ({
  events,
  index,
  revealed = true,
  isPaused,
  reducedMotion = false,
  onGo,
  onSelectIndex,
}) => {
  const total = events.length;

  return (
    <nav aria-label="Celebration events" className="pp-nav-group">
      <div className="pp-nav">
        <button
          type="button"
          className="pp-nav-btn"
          aria-label="Previous event"
          disabled={total <= 1}
          onClick={() => onGo(-1)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>

        <span className="pp-nav-counter" aria-live="polite">
          {total > 0 ? `${index + 1} / ${total}` : ''}
        </span>

        <button
          type="button"
          className="pp-nav-btn"
          aria-label="Next event"
          disabled={total <= 1}
          onClick={() => onGo(1)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {total > 1 && (
        <div className="pp-dots" role="tablist" aria-label="Choose celebration event">
          {events.map((ev, i) => (
            <button
              key={ev.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`View ${ev.name}`}
              onClick={() => onSelectIndex(i)}
              className={`pp-dot${i === index ? ' pp-dot--active' : ''}`}
            >
              {i === index && !reducedMotion && revealed && (
                <i
                  key={`${ev.id}-${index}`}
                  className={`pp-dot-fill${isPaused ? ' pp-dot-fill--paused' : ''}`}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
