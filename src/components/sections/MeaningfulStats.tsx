import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { BookMarked, MapPin, Sparkles, PenLine } from "lucide-react";
import { easeOut } from "@/lib/motion";

const STATS = [
  {
    icon: BookMarked,
    label: "Featured Stories",
    value: "30",
    caption: "Curated Stories",
  },
  {
    icon: MapPin,
    label: "States Represented",
    value: "28",
    caption: "States",
  },
  {
    icon: Sparkles,
    label: "Dream Categories",
    value: "9",
    caption: "Dreams",
  },
  {
    icon: PenLine,
    label: "Your Story",
    value: "-",
    caption: "Could Be Next",
  },
];

export function MeaningfulStats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-16">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.75,
                  delay: i * 0.08,
                  ease: easeOut,
                }}
                className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 text-center shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:shadow-float md:p-8"
              >
                <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-saffron/12 text-saffron transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  {s.value}
                </div>
                <div className="mt-1 font-display text-lg italic text-foreground/80">
                  {s.caption}
                </div>
                <div className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
                  {s.label}
                </div>
              </motion.div>
            );
          })}
        </div>
        <Reveal>
          <p className="mt-8 text-center text-xs text-muted-foreground/80">
            No fabricated counters. Just real stories from real people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
