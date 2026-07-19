import { motion } from "framer-motion";
import { Heart, Share2 } from "lucide-react";
import { useMemo } from "react";
import type { Story } from "@/data/stories";
import { DREAM_COLORS } from "@/data/dreams";
import { Badge } from "@/components/ui/badge";
import { useStoriesStore } from "@/store/stories";
import { toast } from "sonner";

function initialOf(name: string, anonymous?: boolean) {
  if (anonymous) return "•";
  return name.trim().charAt(0).toUpperCase() || "•";
}

const AVATAR_TONES = [
  "bg-rose-100 text-rose-700",
  "bg-amber-100 text-amber-800",
  "bg-emerald-100 text-emerald-700",
  "bg-blue-100 text-blue-700",
  "bg-fuchsia-100 text-fuchsia-700",
  "bg-indigo-100 text-indigo-700",
  "bg-orange-100 text-orange-700",
];

function toneFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return AVATAR_TONES[h % AVATAR_TONES.length];
}

export function StoryCard({ story, index }: { story: Story; index: number }) {
  const liked = useStoriesStore((s) => s.likedIds.has(story.id));
  const toggleLike = useStoriesStore((s) => s.toggleLike);

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `"${story.story}" — ${story.anonymous ? "Anonymous" : story.name}, ${story.city}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "The Wall of Aspirations", text, url });
      } else {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        toast.success("Story copied to clipboard");
      }
    } catch {
      /* user cancelled */
    }
  };

  const tone = useMemo(() => toneFor(story.id), [story.id]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group mb-6 inline-block w-full break-inside-avoid rounded-3xl border border-border/60 bg-card p-7 shadow-elegant transition-shadow duration-500 hover:shadow-float md:p-8"
    >
      <header className="flex items-start gap-4">
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-medium transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 ${tone}`}
        >
          {initialOf(story.name, story.anonymous)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.95rem] font-medium leading-tight">
            {story.anonymous ? "Anonymous" : story.name}
          </p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {story.city} · {story.state}
          </p>
        </div>
        <Badge
          className={`shrink-0 border-0 transition-shadow duration-500 group-hover:shadow-[0_0_18px_oklch(0.755_0.165_55/0.35)] ${DREAM_COLORS[story.dream]}`}
        >
          {story.dream}
        </Badge>
      </header>

      <div className="my-5 h-px bg-border/60" />

      <p className="font-display text-[1rem] leading-[1.65] text-foreground/85 md:text-[1.05rem]">
        {story.story}
      </p>

      <footer className="mt-6 flex items-center justify-between">
        <button
          onClick={() => toggleLike(story.id)}
          aria-pressed={liked}
          aria-label="Like story"
          className="group/like inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-rose-500"
        >
          <motion.span
            animate={
              liked
                ? { scale: [1, 1.35, 1] }
                : { scale: [1, 1.08, 1] }
            }
            transition={
              liked
                ? { duration: 0.35 }
                : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            }
            className="inline-flex"
          >
            <Heart
              className={`h-4 w-4 transition-all group-hover/like:scale-110 ${liked ? "fill-rose-500 text-rose-500" : ""}`}
            />
          </motion.span>
          <span className="tabular-nums">{story.likes}</span>
        </button>
        <button
          onClick={share}
          aria-label="Share story"
          className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </footer>
    </motion.article>
  );
}
