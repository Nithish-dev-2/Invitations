/**
 * gsap.ts — GSAP + ScrollTrigger configuration and shared helpers.
 * GSAP drives scroll-linked parallax, timeline reveals, and staggered paths;
 * Framer Motion handles state transitions, interactive springs, and modals.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const EASE_OUT = 'power3.out';
export const EASE_EXPO = 'expo.out';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
