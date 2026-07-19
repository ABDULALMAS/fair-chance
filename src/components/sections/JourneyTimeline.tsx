import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { BookOpen, GraduationCap, Sparkles, Sunrise, Target } from "lucide-react";
import { smoothTransition } from "@/lib/motion";

const STEPS = [
  {
    icon: Sunrise,
    title: "Dream",
    body: "A small idea, whispered at a kitchen table.",
  },
  {
    icon: BookOpen,
    title: "Preparation",
    body: "Years of study, sacrifice, quiet mornings.",
  },
  { icon: Target, title: "Examination", body: "One paper. One honest chance." },
  {
    icon: GraduationCap,
    title: "Results",
    body: "A name on a list - and a life that changes.",
  },
  { icon: Sparkles, title: "Future", body: "A country built one fair result at a time." },
];

export function JourneyTimeline() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-muted-foreground">
            A student's journey
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Every exam is a chapter in a life.
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-16">
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute left-6 right-6 top-8 h-px bg-border" />
              <motion.div
                style={{ width }}
                transition={smoothTransition}
                className="absolute left-6 top-8 h-px bg-gradient-to-r from-saffron via-primary to-india-green"
              />
              <div className="relative grid grid-cols-5">
                {STEPS.map((s, i) => (
                  <Reveal key={s.title} delay={i * 0.08}>
                    <div className="flex flex-col items-center px-3 text-center">
                      <div className="relative z-10 rounded-full border border-border bg-card p-3 shadow-elegant">
                        <s.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="mt-5 font-display text-xl">{s.title}</h3>
                      <p className="mt-2 max-w-[16ch] text-sm text-muted-foreground">
                        {s.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <div className="md:hidden">
            <div className="relative pl-8">
              <div className="absolute bottom-2 left-4 top-2 w-px bg-border" />
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.06}>
                  <div className="relative mb-8">
                    <div className="absolute -left-8 rounded-full border border-border bg-card p-2 shadow-elegant">
                      <s.icon className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="font-display text-lg">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
