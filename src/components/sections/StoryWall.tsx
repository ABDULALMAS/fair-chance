import { useEffect, useMemo, useRef, useState } from "react";
import { useStoriesStore } from "@/store/stories";
import { StoryCard } from "@/components/StoryCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { RecentlyShared } from "@/components/sections/RecentlyShared";
import { FeaturedStory } from "@/components/sections/FeaturedStory";
import { Quote } from "lucide-react";

export function StoryWall({ onShareClick }: { onShareClick: () => void }) {
  const stories = useStoriesStore((s) => s.stories);

  
  const loading = useStoriesStore((s) => s.loading);
  const error = useStoriesStore((s) => s.error);
  const fetchStories = useStoriesStore((s) => s.fetchStories);
  const [limit, setLimit] = useState(18);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const featured = stories[0];
  const rotation = useMemo(() => stories.slice(0, 6), [stories]);
  const rest = useMemo(() => stories.slice(1), [stories]);

  const shown = useMemo(() => {
    if (rest.length === 0) return [];

    const pool: typeof rest = [];
    let round = 0;
    while (pool.length < limit) {
      rest.forEach((s) => pool.push({ ...s, id: `${s.id}-r${round}` }));
      round++;
    }
    return pool.slice(0, limit);
  }, [rest, limit]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setLimit((l) => Math.min(l + 12, 120));
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="story-wall" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">The wall</p>
          <h2 className="font-display text-3xl md:text-5xl">The Wall of Aspirations.</h2>
          {loading && <p className="text-sm text-muted-foreground">Loading stories...</p>}
          {error && (
            <div className="flex flex-col items-center gap-3">
              <p className="max-w-xl text-sm text-destructive">{error}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => void fetchStories()}
                className="rounded-full"
              >
                Try Again
              </Button>
            </div>
          )}
        </Reveal>

        {/* Editorial quote */}
        <Reveal delay={0.1}>
          <figure className="mx-auto mt-12 max-w-2xl text-center">
            <Quote className="mx-auto h-6 w-6 text-saffron/70" />
            <blockquote className="mt-4 font-display text-2xl italic leading-snug text-foreground/85 md:text-3xl">
              Behind every examination is a family that hopes.
            </blockquote>
          </figure>
        </Reveal>
      </div>

      {/* Recently shared ticker */}
      <div className="mt-14">
        <RecentlyShared />
      </div>

      {/* Featured story */}
      <div className="mx-auto mt-16 max-w-6xl px-6">
        {featured && <FeaturedStory story={featured} rotation={rotation} />}
        {!featured && !loading && (
          <Reveal className="rounded-3xl border border-dashed border-border/70 bg-card/50 p-10 text-center">
            <p className="font-display text-2xl">No stories yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Be the first to add a voice to the wall.
            </p>
          </Reveal>
        )}

        <Reveal className="mt-20 flex flex-col items-center gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">More voices</p>
          <h3 className="font-display text-2xl md:text-3xl">Read one. Then share your own.</h3>
          <Button
            onClick={onShareClick}
            className="mt-2 rounded-full bg-primary px-6 shadow-elegant transition-all hover:-translate-y-0.5 hover:shadow-float"
          >
            Share Your Story
          </Button>
        </Reveal>

        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {shown.map((s, i) => (
            <StoryCard key={s.id} story={s} index={i} />
          ))}
        </div>

        <div ref={sentinelRef} className="h-8" />
      </div>
    </section>
  );
}
