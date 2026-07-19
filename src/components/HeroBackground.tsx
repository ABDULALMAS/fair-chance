import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Layered decorative background: books, caps, pencils, paper airplanes,
 * and constitution-inspired concentric line geometry. Parallax-driven.
 */
export function HeroBackground() {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Warm radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--saffron)/8%,transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,var(--india-green)/6%,transparent_50%)]" />

      {/* Concentric Ashoka-style rings, faint */}
      <motion.svg
        style={{ rotate: shouldReduceMotion ? 0 : rotate }}
        className="absolute -right-40 -top-40 h-[560px] w-[560px] text-primary/[0.05]"
        viewBox="0 0 200 200"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <circle
            key={i}
            cx="100"
            cy="100"
            r={20 + i * 10}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2 4"
          />
        ))}
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 24;
          return (
            <line
              key={i}
              x1={100}
              y1={100}
              x2={100 + Math.cos(a) * 95}
              y2={100 + Math.sin(a) * 95}
              stroke="currentColor"
              strokeWidth="0.3"
            />
          );
        })}
      </motion.svg>

      {/* Books - bottom left */}
      <motion.svg
        style={{ y: shouldReduceMotion ? 0 : y2 }}
        className="absolute -bottom-8 left-6 h-40 w-40 text-primary/[0.07] md:h-56 md:w-56"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="8" y="16" width="8" height="40" rx="1" />
        <rect x="18" y="10" width="8" height="46" rx="1" />
        <rect x="28" y="20" width="8" height="36" rx="1" />
        <path d="M40 24 L56 20 L56 56 L40 56 Z" />
        <line x1="40" y1="32" x2="56" y2="28" />
      </motion.svg>

      {/* Graduation cap - top right */}
      <motion.svg
        style={{ y: shouldReduceMotion ? 0 : y1 }}
        className="absolute right-10 top-24 h-28 w-28 text-primary/[0.08] md:h-40 md:w-40"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 26 L32 14 L60 26 L32 38 Z" />
        <path d="M16 30 V44 C16 48 24 52 32 52 C40 52 48 48 48 44 V30" />
        <line x1="58" y1="26" x2="58" y2="42" />
        <circle cx="58" cy="44" r="2" fill="currentColor" />
      </motion.svg>

      {/* Pencil - center right */}
      <motion.svg
        style={{ y: shouldReduceMotion ? 0 : y3 }}
        className="absolute right-1/4 top-1/2 h-24 w-24 -rotate-45 text-saffron/25 md:h-32 md:w-32"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M8 56 L14 46 L46 14 L54 22 L22 54 Z" />
        <path d="M46 14 L54 22" />
        <path d="M14 46 L22 54" />
      </motion.svg>

      {/* Paper airplane - upper mid */}
      <motion.svg
        style={{ y: shouldReduceMotion ? 0 : y2 }}
        className="absolute left-1/3 top-16 h-16 w-16 text-india-green/30 md:h-24 md:w-24"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 32 L60 6 L44 60 L32 38 Z" />
        <path d="M4 32 L32 38" />
      </motion.svg>

      {/* Small geometric line motifs */}
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full text-primary/[0.04]"
      >
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}
