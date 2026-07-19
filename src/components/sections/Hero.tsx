import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HeroBackground } from "@/components/HeroBackground";
import { FloatingDreams } from "@/components/FloatingDreams";
import { ArrowRight, Sparkles } from "lucide-react";
import { easeOut, smoothTransition } from "@/lib/motion";

interface HeroProps {
  onShareClick: () => void;
  onReadClick: () => void;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

export function Hero({ onShareClick, onReadClick }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-28 md:pb-36 md:pt-36">
      <HeroBackground />
      <FloatingDreams />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          variants={shouldReduceMotion ? undefined : container}
          initial={shouldReduceMotion ? false : "hidden"}
          animate={shouldReduceMotion ? undefined : "show"}
          className="text-center"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-saffron" />
              An independent civic initiative
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mx-auto mt-8 max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-[5.25rem]"
          >
            Every Dream Deserves
            <br />
            <span className="text-gradient-saffron italic">A Fair Chance.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl"
          >
            Every examination represents years of effort, sacrifice and hope.
            Whatever your views may be, every student deserves transparency,
            fairness and trust.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={onShareClick}
              className="group h-12 rounded-full bg-primary px-7 text-base shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:shadow-float active:translate-y-0"
            >
              Share Your Story
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={onReadClick}
              className="h-12 rounded-full px-7 text-base transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              Read Stories
            </Button>
          </motion.div>

          <motion.p
            variants={item}
            className="mx-auto mt-8 max-w-md text-xs text-muted-foreground/80"
          >
            Not affiliated with any organization or political party.
          </motion.p>
        </motion.div>

        {/* Tagline block */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ ...smoothTransition, delay: 0.9, duration: 0.9 }}
          className="mx-auto mt-20 max-w-xl rounded-3xl border border-border/60 bg-card/60 p-6 text-center shadow-elegant backdrop-blur"
        >
          <p className="font-display text-2xl italic text-foreground/90 md:text-3xl">
            Millions prepare.
            <br />
            <span className="text-saffron">
              Every dream deserves a fair chance.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
