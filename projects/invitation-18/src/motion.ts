import type { Variants } from 'framer-motion';

/* Shared cinematic motion for all wording on the invitation. */

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Rises gently out of a soft blur. */
export const cinematic: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.985, filter: 'blur(9px)' },
  visible: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.95, ease: EASE } },
};

/**
 * Script headings are "written on": revealed left to right like ink, while lifting out of a blur.
 * The clip box is padded so Chopin Script's swashes are never cut.
 */
export const script: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(8px)', clipPath: 'inset(-40% 105% -40% -10%)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    clipPath: 'inset(-40% -10% -40% -10%)',
    transition: { duration: 1.1, ease: EASE, clipPath: { duration: 1.3, ease: [0.65, 0, 0.35, 1] } },
  },
};

/** Container that reveals its children one after another. */
export const sequence = (stagger = 0.13, delay = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
