import { Reveal } from "@/components/Reveal";
import { Clock, ShieldCheck, Sprout } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const ITEMS = [
  {
    icon: Clock,
    title: "Years of Preparation",
    body: "Families make enormous sacrifices - savings, land, sleep - long before the exam hall opens its doors.",
    color: "text-saffron",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    body: "A fair process builds confidence. It tells every student that their years of work will be weighed honestly.",
    color: "text-primary",
  },
  {
    icon: Sprout,
    title: "Future",
    body: "Education shapes the country's future - one classroom, one honest result, one dream at a time.",
    color: "text-india-green",
  },
];

export function WhyItMatters() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-muted-foreground">
            Why it matters
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Beyond the marksheet.
          </h2>
          <p className="mt-4 text-muted-foreground">
            An examination is not just a paper. It is a promise the country
            makes to a student on the morning of the test.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {ITEMS.map((it, idx) => (
            <Reveal key={it.title} delay={idx * 0.08}>
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="h-full rounded-3xl border border-border/60 bg-card p-8 shadow-elegant transition-shadow duration-300 hover:shadow-float"
              >
                <div className={`inline-flex rounded-2xl bg-muted p-3 ${it.color}`}>
                  <it.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-2xl">{it.title}</h3>
                <p className="mt-3 text-muted-foreground">{it.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
