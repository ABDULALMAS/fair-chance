import { AnimatePresence, motion } from "framer-motion";
import { Quote, Heart, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { Story } from "@/data/stories";
import { DREAM_COLORS } from "@/data/dreams";
import { Badge } from "@/components/ui/badge";
import { useStoriesStore } from "@/store/stories";

/**
 * Featured, magazine-style story card. If `rotation` is provided, gently
 * crossfades to the next story every 15s — the "Story of the Moment".
 */
export function FeaturedStory({
  story,
  rotation,
}: {
  story: Story;
  rotation?: Story[];
}) {
  const pool = rotation && rotation.length > 0 ? rotation : [story];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (pool.length <= 1) return;
    const t = window.setInterval(
      () => setIdx((i) => (i + 1) % pool.length),
      15000,
    );
    return () => window.clearInterval(t);
  }, [pool.length]);

  const current = pool[idx] ?? story;
  const liked = useStoriesStore((s) => s.likedIds.has(current.id));
  const toggleLike = useStoriesStore((s) => s.toggleLike);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mx-auto max-w-4xl overflow-hidden rounded-[2.25rem] border border-border/60 bg-card shadow-magazine"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-saffron/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-india-green/10 blur-3xl" />

      <div className="relative grid gap-0 md:grid-cols-[1.4fr_1fr]">
        <div className="p-10 md:p-14">
          <div className="flex items-center gap-3">
            <span className="text-[0.65rem] uppercase tracking-[0.32em] text-saffron">
              Story of the moment
            </span>
            <span className="h-px flex-1 bg-border/60" />
          </div>

          <Quote className="mt-6 h-8 w-8 text-saffron/70" />

          <div className="relative mt-4 min-h-[9rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-2xl leading-[1.35] text-foreground/90 md:text-[1.75rem]">
                  &ldquo;{current.story}&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-saffron/15 font-display text-xl text-foreground">
                    {(current.anonymous ? "•" : current.name.charAt(0)).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium">
                      {current.anonymous ? "Anonymous" : current.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {current.city} · {current.state}
                    </p>
                  </div>
                  <Badge className={`ml-auto border-0 ${DREAM_COLORS[current.dream]}`}>
                    {current.dream}
                  </Badge>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative flex flex-col justify-between border-t border-border/60 bg-gradient-to-br from-saffron/8 via-transparent to-india-green/8 p-10 md:border-l md:border-t-0 md:p-14">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.32em] text-muted-foreground">
              Why it matters
            </p>
            <p className="mt-4 font-display text-lg italic leading-relaxed text-foreground/80">
              One student. One family. One quiet hope that the paper is
              honest, and the process is fair.
            </p>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <button
              onClick={() => toggleLike(current.id)}
              aria-pressed={liked}
              aria-label="Like featured story"
              className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-2 text-sm text-muted-foreground transition-all hover:text-rose-500 hover:shadow-elegant"
            >
              <motion.span
                animate={{ scale: liked ? [1, 1.35, 1] : 1 }}
                transition={{ duration: 0.35 }}
              >
                <Heart
                  className={`h-4 w-4 ${liked ? "fill-rose-500 text-rose-500" : ""}`}
                />
              </motion.span>
              <span className="tabular-nums">{current.likes + (liked ? 1 : 0)}</span>
            </button>
            <button
              aria-label="Share"
              className="rounded-full border border-border/60 bg-background/60 p-2 text-muted-foreground transition-all hover:text-foreground hover:shadow-elegant"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          {pool.length > 1 && (
            <div className="mt-6 flex items-center gap-1.5">
              {pool.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === idx ? "w-6 bg-saffron" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
