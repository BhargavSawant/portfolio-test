import type { Transition, Variants } from "framer-motion";

export const SNAPPY_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.8,
} as const satisfies Transition;

export const CARD_TILT_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.6,
} as const satisfies Transition;

export const CURSOR_SPRING = {
  type: "spring",
  stiffness: 460,
  damping: 36,
  mass: 0.4,
} as const satisfies Transition;

export const SMOOTH_REVEAL = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
} as const satisfies Transition;

/** Inspired by exponential ease-out headline sweeps */
export const KINETIC_REVEAL = {
  duration: 0.72,
  ease: [0.16, 1, 0.3, 1],
} as const satisfies Transition;

export const STANDARD_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export const maskedLineVariants: Variants = {
  hidden: {
    y: "105%",
    scaleX: 1.06,
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: "0%",
    scaleX: 1,
    opacity: 1,
    transition: {
      ...KINETIC_REVEAL,
      delay,
    },
  }),
};

export const fadeLiftVariants: Variants = {
  hidden: {
    y: 16,
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      ...SMOOTH_REVEAL,
      delay,
    },
  }),
};

export const sectionRevealVariants: Variants = {
  hidden: {
    y: 18,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: SMOOTH_REVEAL,
  },
};
