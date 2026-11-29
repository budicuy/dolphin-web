import type { Variants } from "motion/react";

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const blurRevealVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: SMOOTH_EASE,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.03,
    },
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.15,
} as const;
