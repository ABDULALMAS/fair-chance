import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { INDIA_STATES } from "@/data/india-map";
import { useStoriesStore } from "@/store/stories";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { X, MapPin, Feather } from "lucide-react";
import { DREAM_COLORS } from "@/data/dreams";
import { Button } from "@/components/ui/button";
import { easeOut, smoothTransition } from "@/lib/motion";

export function IndiaMap({ onShareClick }: { onShareClick?: () => void }) {
  const stories = useStoriesStore((s) => s.stories);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const byState = useMemo(() => {
    const m = new Map<string, number>();
    stories.forEach((s) => m.set(s.state, (m.get(s.state) ?? 0) + 1));
    return m;
  }, [stories]);

  const selectedRegion = INDIA_STATES.find((s) => s.name === selected);
  const filtered = selected ? stories.filter((s) => s.state === selected) : [];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-muted-foreground">
            From every corner
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Voices across India.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tap a state to hear from the students preparing there.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="rounded-3xl border border-border/60 bg-card p-4 shadow-elegant">
              <svg viewBox="0 0 520 560" className="h-auto w-full">
                <g>
                  {INDIA_STATES.map((state) => {
                    const isSel = selected === state.name;
                    const isHover = hovered === state.name;
                    const count = byState.get(state.name) ?? 0;
                    const hasStories = count > 0;
                    const dimmed = selected && !isSel;
                    const toggleSelected = () =>
                      setSelected(isSel ? null : state.name);

                    return (
                      <motion.path
                        key={state.id}
                        d={state.d}
                        onClick={toggleSelected}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            toggleSelected();
                          }
                        }}
                        onMouseEnter={() => setHovered(state.name)}
                        onMouseLeave={() => setHovered(null)}
                        initial={false}
                        animate={{
                          fill: isSel
                            ? "var(--india-green)"
                            : isHover
                              ? "var(--saffron)"
                              : hasStories
                                ? "var(--saffron)"
                                : "var(--muted)",
                          opacity: isSel
                            ? 1
                            : isHover
                              ? 0.85
                              : dimmed
                                ? 0.18
                                : hasStories
                                  ? 0.42
                                  : 0.5,
                        }}
                        transition={{ ...smoothTransition, duration: 0.32 }}
                        stroke="var(--background)"
                        strokeWidth={1.5}
                        style={{ cursor: "pointer", outline: "none" }}
                        role="button"
                        tabIndex={0}
                        aria-label={`${state.name}: ${count} stories`}
                      />
                    );
                  })}
                </g>
              </svg>
              <div className="mt-3 flex flex-wrap items-center gap-4 px-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-saffron/60" /> Has
                  stories
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-india-green" />{" "}
                  Selected
                </div>
                {hovered && (
                  <div className="ml-auto flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" />
                    <span className="font-medium text-foreground">
                      {hovered}
                    </span>
                    <span>&middot; {byState.get(hovered) ?? 0} stories</span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-elegant md:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {selected && selectedRegion ? (
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: easeOut }}
                >
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Stories from
                      </p>
                      <h3 className="truncate font-display text-2xl">
                        {selected}
                      </h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge className="border-0 bg-india-green/15 text-india-green">
                        {filtered.length}{" "}
                        {filtered.length === 1 ? "story" : "stories"}
                      </Badge>
                      <button
                        onClick={() => setSelected(null)}
                        aria-label="Clear selection"
                        className="rounded-full border border-border p-2 text-muted-foreground transition-all duration-300 hover:bg-muted active:scale-95"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  {filtered.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/70 bg-background/40 px-6 py-12 text-center"
                    >
                      <div className="grid h-14 w-14 place-items-center rounded-full bg-saffron/12 text-saffron">
                        <Feather className="h-6 w-6" />
                      </div>
                      <p className="mt-5 font-display text-xl">
                        Be the first voice from {selected}.
                      </p>
                      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                        No one has shared a dream from this state yet. Yours
                        could be the first.
                      </p>
                      <Button
                        onClick={onShareClick}
                        className="mt-6 rounded-full bg-primary px-6 shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:shadow-float active:translate-y-0"
                      >
                        Share Your Story
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.ul
                      initial="hidden"
                      animate="show"
                      variants={{
                        hidden: {},
                        show: { transition: { staggerChildren: 0.06 } },
                      }}
                      className="space-y-4"
                    >
                      {filtered.map((s) => (
                        <motion.li
                          key={s.id}
                          variants={{
                            hidden: { opacity: 0, y: 8 },
                            show: { opacity: 1, y: 0 },
                          }}
                          transition={{ duration: 0.4, ease: easeOut }}
                          className="rounded-2xl border border-border/50 bg-background/40 p-4"
                        >
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-medium">
                              {s.anonymous ? "Anonymous" : s.name}
                            </span>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              &middot; {s.city}
                            </span>
                            <Badge
                              className={`ml-auto shrink-0 border-0 ${DREAM_COLORS[s.dream]}`}
                            >
                              {s.dream}
                            </Badge>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {s.story}
                          </p>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: easeOut }}
                  className="flex h-full min-h-[280px] flex-col items-center justify-center text-center"
                >
                  <p className="font-display text-xl">Select a state</p>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Hover to explore. Click any state to read stories from
                    students preparing there.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
