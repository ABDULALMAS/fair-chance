import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { easeOut, revealViewport } from "@/lib/motion";

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-background py-24">
      <div className="pointer-events-none absolute inset-x-0 -top-20 mx-auto h-40 w-[60%] rounded-full bg-saffron/8 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-[50%] rounded-full bg-india-green/8 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={revealViewport}
          transition={{ duration: 0.85, ease: easeOut }}
          className="font-display text-3xl italic text-foreground/90 md:text-4xl"
        >
          Thank you for reading.
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={revealViewport}
          transition={{ duration: 0.85, delay: 0.16, ease: easeOut }}
          className="mt-8 font-display text-2xl italic md:text-3xl"
        >
          Every dream deserves{" "}
          <span className="text-gradient-saffron">a fair chance.</span>
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
          viewport={revealViewport}
          transition={{ duration: 0.7, delay: 0.28, ease: easeOut }}
          className="mx-auto mt-14 max-w-md text-sm leading-relaxed text-muted-foreground"
        >
          <p className="inline-flex items-center gap-1.5">
            Built with{" "}
            <Heart className="h-3.5 w-3.5 fill-saffron text-saffron" /> hope,
          </p>
          <p>for students,</p>
          <p>by an independent developer.</p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
          viewport={revealViewport}
          transition={{ duration: 0.7, delay: 0.36, ease: easeOut }}
          className="mx-auto mt-10 max-w-lg border-t border-border/60 pt-6 text-xs text-muted-foreground/80"
        >
          <p>Independent civic initiative.</p>
          <p className="mt-1">
            Not affiliated with any organization or political party.
          </p>
        </motion.div>

        <p className="mt-8 text-[0.7rem] uppercase tracking-[0.28em] text-muted-foreground/60">
          Copyright {new Date().getFullYear()} The Wall of Aspirations
        </p>
      </div>
    </footer>
  );
}
