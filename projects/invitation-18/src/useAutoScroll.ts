import { useEffect, useRef, useState } from 'react';

const HOLD = 5200; // ms each page rests, so its wording can animate in and be read
const GLIDE = 1900; // ms for the eased glide to the next page
const RESUME_AFTER = 5000; // ms of no interaction before auto-scroll carries on

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Resting points down the page: the top of each section, plus one-screen steps through tall ones. */
const getStops = () => {
  const vh = window.innerHeight;
  const max = document.documentElement.scrollHeight - vh;
  const stops = new Set<number>();
  document.querySelectorAll('main section').forEach((el) => {
    const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
    const height = (el as HTMLElement).offsetHeight;
    stops.add(Math.min(top, max));
    if (height > vh * 1.15) {
      for (let y = top + vh * 0.85; y < top + height - vh; y += vh * 0.85) stops.add(Math.round(Math.min(y, max)));
      stops.add(Math.round(Math.min(top + height - vh, max)));
    }
  });
  stops.add(max);
  // Merge stops that sit too close together, so every glide is a meaningful move
  return [...stops]
    .sort((a, b) => a - b)
    .filter((y, i, all) => i === 0 || y - all[i - 1] > vh * 0.3 || y === max);
};

/**
 * Carries the guest through the invitation page by page: it rests on each section, then glides
 * to the next with a soft ease. It pauses as soon as the guest scrolls, touches, types or presses a
 * key, and carries on from wherever they are once they stop.
 */
export const useAutoScroll = (enabled: boolean, startDelay = 5000) => {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let timer = 0;
    let gliding = false;
    let lastInteraction = 0;
    let expectedY = -1;

    const isTyping = () => {
      const el = document.activeElement;
      return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
    };

    const stopGlide = () => {
      cancelAnimationFrame(raf);
      gliding = false;
    };

    const schedule = (delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(next, delay);
    };

    const glideTo = (target: number) => {
      const from = window.scrollY;
      const start = performance.now();
      gliding = true;
      const step = (now: number) => {
        const t = Math.min((now - start) / GLIDE, 1);
        expectedY = Math.round(from + (target - from) * easeInOut(t));
        window.scrollTo({ top: expectedY, behavior: 'instant' as ScrollBehavior });
        if (t < 1) raf = requestAnimationFrame(step);
        else {
          gliding = false;
          schedule(HOLD);
        }
      };
      raf = requestAnimationFrame(step);
    };

    function next() {
      const idleFor = performance.now() - lastInteraction;
      if (pausedRef.current || isTyping() || idleFor < RESUME_AFTER) {
        schedule(pausedRef.current ? 800 : Math.max(RESUME_AFTER - idleFor, 400));
        return;
      }
      const target = getStops().find((y) => y > window.scrollY + 8);
      if (target === undefined) return; // reached the end — rest there
      glideTo(target);
    }

    const interrupt = () => {
      lastInteraction = performance.now();
      if (gliding) stopGlide();
      schedule(RESUME_AFTER);
    };
    // A scroll we didn't make means the guest is scrolling themselves
    const onScroll = () => {
      if (Math.abs(window.scrollY - expectedY) > 2) interrupt();
    };

    const opts = { passive: true } as const;
    window.addEventListener('wheel', interrupt, opts);
    window.addEventListener('touchstart', interrupt, opts);
    window.addEventListener('keydown', interrupt);
    window.addEventListener('scroll', onScroll, opts);
    expectedY = window.scrollY;
    schedule(startDelay);

    return () => {
      stopGlide();
      window.clearTimeout(timer);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('touchstart', interrupt);
      window.removeEventListener('keydown', interrupt);
      window.removeEventListener('scroll', onScroll);
    };
  }, [enabled, startDelay]);

  const toggle = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  };

  return { paused, toggle };
};
