import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { revealVariants, revealViewport, smoothTransition } from "@/lib/motion";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      custom={delay}
      variants={shouldReduceMotion ? undefined : revealVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "show"}
      viewport={revealViewport}
      transition={smoothTransition}
    >
      {children}
    </motion.div>
  );
}
