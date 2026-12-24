import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { loadType } from './FitText';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Shared GSAP entrance lifecycle hook: waits for image decode and fonts, pauses
 * while offscreen or hidden, honors reduced-motion preferences, and exposes replay.
 */
export function useEntrance(build: (root: HTMLElement) => gsap.core.Timeline) {
  const root = useRef<HTMLDivElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const inView = useInView(root, { amount: 0.18 });
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_MOTION_QUERY).matches);
  const [active, setActive] = useState(!document.hidden);

  useEffect(() => {
    let alive = true;
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setReduced(media.matches);
    const visibility = () => setActive(!document.hidden);
    const print = () => animation.current?.progress(1).pause();

    media.addEventListener('change', update);
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('beforeprint', print);

    const art = Array.from(root.current!.querySelectorAll('img'));
    Promise.allSettled([loadType(), ...art.map((img) => img.decode())]).then(() => {
      if (alive) setReady(true);
    });

    return () => {
      alive = false;
      media.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('beforeprint', print);
    };
  }, []);

  useLayoutEffect(() => {
    if (reduced) return;
    const scope = gsap.context(() => {
      animation.current = build(root.current!).pause(0);
    }, root);
    return () => {
      animation.current = null;
      scope.revert();
    };
  }, [reduced, build]);

  useLayoutEffect(() => {
    animation.current?.paused(!ready || !active || !inView);
  }, [inView, active, ready, reduced]);

  function replay() {
    if (ready && active && !reduced) animation.current?.restart();
  }

  return { root, ready, reduced, replay };
}
