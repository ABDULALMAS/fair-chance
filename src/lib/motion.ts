import type { Transition, Variants } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const smoothTransition: Transition = {
  duration: 0.55,
  ease: easeOut,
};

export const quickTransition: Transition = {
  duration: 0.28,
  ease: easeOut,
};

export const revealViewport = {
  once: true,
  amount: 0.18,
  margin: "0px 0px -10% 0px",
} as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...smoothTransition, delay },
  }),
};
