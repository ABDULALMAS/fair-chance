import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

const STATS = [
  { label: "Stories Shared", value: 12847 },
  { label: "Supporters", value: 84392 },
  { label: "Cities Represented", value: 312 },
  { label: "Dreams", value: 27506 },
];

function Stat({ value, label, inView }: { value: number; label: string; inView: boolean }) {
  const n = useCountUp(value, 2200, inView);
  return (
    <div className="flex-1 rounded-3xl border border-border/60 bg-card p-8 text-center shadow-elegant">
      <div className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
        {n.toLocaleString("en-IN")}
      </div>
      <div className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function LiveCounter() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {STATS.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} inView={inView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
