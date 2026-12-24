/**
 * useGsap.ts — Lifecycle-safe GSAP + ScrollTrigger hooks for React.
 */
import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Stagger-reveals child nodes matching `selector` when the container enters viewport.
 * Respects prefers-reduced-motion cleanly and avoids leaving nodes permanently hidden.
 */
export function useScrollReveal<T extends HTMLElement>(
  selector = '[data-reveal]',
  options?: { stagger?: number; y?: number; x?: number; delay?: number; start?: string }
) {
  const ref = useRef<T>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const items = el.querySelectorAll(selector);
    if (!items.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: options?.y ?? 26,
          x: options?.x ?? 0,
          filter: 'blur(6px)',
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          stagger: options?.stagger ?? 0.1,
          delay: options?.delay ?? 0,
          ease: 'power3.out',
          clearProps: 'filter',
          scrollTrigger: {
            trigger: el,
            start: options?.start ?? 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [selector]);

  return ref;
}

/**
 * Scrubbed vertical parallax on an image or background inside the section.
 */
export function useParallax<T extends HTMLElement>(
  targetSelector: string,
  strength = 36
) {
  const sectionRef = useRef<T>(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    const target = section.querySelector(targetSelector);
    if (!target) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { y: -strength },
        {
          y: strength,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [targetSelector, strength]);

  return sectionRef;
}
