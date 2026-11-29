import type { Transition, Variants } from "motion/react";

export const ISLAND_SPRING = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 0.9,
} as const satisfies Transition;

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: SMOOTH_EASE,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.2,
} as const;
