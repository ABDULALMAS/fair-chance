import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-background py-24">
      <div className="pointer-events-none absolute inset-x-0 -top-20 mx-auto h-40 w-[60%] rounded-full bg-saffron/8 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-[50%] rounded-full bg-india-green/8 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl italic text-foreground/90 md:text-4xl"
        >
          Thank you for reading.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display text-2xl italic md:text-3xl"
        >
          Every dream deserves{" "}
          <span className="text-gradient-saffron">a fair chance.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="mx-auto mt-14 max-w-md text-sm leading-relaxed text-muted-foreground"
        >
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="h-3.5 w-3.5 fill-saffron text-saffron" /> hope,
          </p>
          <p>for students,</p>
          <p>by an independent developer.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mx-auto mt-10 max-w-lg border-t border-border/60 pt-6 text-xs text-muted-foreground/80"
        >
          <p>Independent civic initiative.</p>
          <p className="mt-1">
            Not affiliated with any organization or political party.
          </p>
        </motion.div>

        <p className="mt-8 text-[0.7rem] uppercase tracking-[0.28em] text-muted-foreground/60">
          © {new Date().getFullYear()} The Wall of Aspirations
        </p>
      </div>
    </footer>
  );
}
