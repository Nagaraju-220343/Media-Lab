import type { Transition, Variants } from "framer-motion";

/**
 * Motion constants aligned with design.md v1.1 Section 8:
 * - Micro-interactions: 160--240 ms
 * - Section reveals: 400--700 ms
 * - Stagger interval: 60--120 ms
 * - Natural ease-out / ease-in-out curves; no elastic or bouncy effects.
 * - Prefer transform, opacity, and selective clip-path transitions.
 */
export const MOTION_EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const MOTION_EASE_IN_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const UI_TRANSITION: Transition = {
  duration: 0.2,
  ease: MOTION_EASE_OUT,
};

export const SECTION_TRANSITION: Transition = {
  duration: 0.55,
  ease: MOTION_EASE_OUT,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

/** A. Hero entrance presets (brief, coordinated, non-blocking) */
export const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: MOTION_EASE_OUT,
    },
  },
};

export const heroVisualVariants: Variants = {
  hidden: { opacity: 0, scale: 0.985 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: MOTION_EASE_OUT,
    },
  },
};

/** B. Scroll reveals & staggered groups */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SECTION_TRANSITION,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

/** C. Selective editorial image reveal (clip-path + restrained scale-to-normal) */
export const imageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(6% 0% 0% 0%)",
    scale: 1.03,
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: {
      duration: 0.65,
      ease: MOTION_EASE_OUT,
    },
  },
};

/** E. Product / capability tab panel switching */
export const panelSwitchVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: MOTION_EASE_OUT,
    },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: {
      duration: 0.16,
      ease: MOTION_EASE_IN_OUT,
    },
  },
};
