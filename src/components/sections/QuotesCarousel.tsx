import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { QUOTES } from "@/data/quotes";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function QuotesCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 10000);
    return () => clearInterval(t);
  }, [paused]);

  const q = QUOTES[i];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <p className="mb-3 text-center text-xs uppercase tracking-[0.28em] text-muted-foreground">
            Voices
          </p>
          <h2 className="text-center font-display text-3xl md:text-5xl">
            In their own words.
          </h2>
        </Reveal>

        <div
          className="relative mt-14 min-h-[220px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Quote className="absolute -top-6 left-1/2 h-10 w-10 -translate-x-1/2 text-saffron/60" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="font-display text-2xl italic leading-snug text-foreground md:text-4xl">
                “{q.text}”
              </p>
              <footer className="mt-6 text-sm text-muted-foreground">
                — {q.author}, {q.city}
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-2">
            {QUOTES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Quote ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-8 bg-primary" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
