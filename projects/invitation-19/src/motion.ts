import type { Variants } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1] as const;

export const cinematic: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.985, filter: 'blur(9px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.95, ease: EASE },
  },
};

export const sequence = (stagger = 0.13, delay = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
