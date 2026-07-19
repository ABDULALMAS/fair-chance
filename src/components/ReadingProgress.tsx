import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin, elegant reading progress bar. Saffron -> India green gradient.
 * Spring-smoothed for a premium feel.
 */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-saffron via-saffron/80 to-india-green shadow-[0_0_12px_oklch(0.755_0.165_55/0.55)]"
    />
  );
}
