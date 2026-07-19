import { useEffect, useMemo, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const WORDS = [
  "Doctor", "Teacher", "Scientist", "IAS", "Pilot", "Engineer",
  "Artist", "Researcher", "Lawyer", "Professor", "Nurse",
  "Entrepreneur", "Architect", "Designer", "Journalist",
  "Diplomat", "Astronaut", "Musician", "Chef", "Economist",
  "Historian", "Farmer", "Filmmaker", "Athlete", "Psychologist",
];

// Deterministic pseudo-random for SSR/client parity.
function seed(i: number, salt: number) {
  return ((Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453) % 1 + 1) % 1;
}

interface FloatingWord {
  word: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  blur: number;
  depth: number; // 0..1, deeper = further back (less mouse response)
  duration: number;
  delay: number;
}

/**
 * Firefly-like drifting dream words. Reacts subtly to mouse position;
 * near words respond more, distant blurred words barely move.
 */
export function FloatingDreams() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 40, damping: 20, mass: 0.6 });
  const smy = useSpring(my, { stiffness: 40, damping: 20, mass: 0.6 });

  const words = useMemo<FloatingWord[]>(() => {
    return WORDS.map((word, i) => {
      const depth = seed(i, 1); // 0..1
      const near = depth > 0.55;
      return {
        word,
        x: seed(i, 2) * 100,
        y: seed(i, 3) * 100,
        size: near ? 0.95 + seed(i, 4) * 0.4 : 0.7 + seed(i, 5) * 0.25,
        opacity: near ? 0.28 + seed(i, 6) * 0.22 : 0.12 + seed(i, 7) * 0.12,
        blur: near ? 0 : 1 + seed(i, 8) * 2.2,
        depth,
        duration: 14 + seed(i, 9) * 12,
        delay: seed(i, 10) * -20,
      };
    });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldReduceMotion) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {words.map((w, i) => (
        <FloatingWordEl
          key={w.word + i}
          w={w}
          smx={smx}
          smy={smy}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}
    </div>
  );
}

function FloatingWordEl({
  w,
  smx,
  smy,
  shouldReduceMotion,
}: {
  w: FloatingWord;
  smx: ReturnType<typeof useSpring>;
  smy: ReturnType<typeof useSpring>;
  shouldReduceMotion: boolean | null;
}) {
  // Near words move more; distant blurred words drift almost nothing.
  const amp = 30 * w.depth;
  const tx = useTransform(smx, (v) => v * amp);
  const ty = useTransform(smy, (v) => v * amp * 0.6);

  return (
    <motion.span
      style={{
        left: `${w.x}%`,
        top: `${w.y}%`,
        x: shouldReduceMotion ? 0 : tx,
        y: shouldReduceMotion ? 0 : ty,
        filter: w.blur ? `blur(${w.blur}px)` : undefined,
        fontSize: `${w.size}rem`,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display italic tracking-tight text-primary"
      initial={false}
    >
      <motion.span
        className="block"
        initial={{ opacity: shouldReduceMotion ? w.opacity : 0 }}
        animate={
          shouldReduceMotion
            ? { opacity: w.opacity }
            : {
                opacity: [0, w.opacity, w.opacity, 0],
                y: [0, -18, 0],
              }
        }
        transition={{
          duration: w.duration,
          delay: w.delay,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        {w.word}
      </motion.span>
    </motion.span>
  );
}
