import { motion, useReducedMotion } from "framer-motion";
import { Share2 } from "lucide-react";
import { useMemo } from "react";
import type { Story } from "@/data/stories";
import { DREAM_COLORS } from "@/data/dreams";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { easeOut, revealViewport } from "@/lib/motion";

function initialOf(name: string, anonymous?: boolean) {
  if (anonymous) return "*";
  return name.trim().charAt(0).toUpperCase() || "*";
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
  const shouldReduceMotion = useReducedMotion();

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `"${story.story}" - ${
      story.anonymous ? "Anonymous" : story.name
    }, ${story.city}`;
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
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      viewport={revealViewport}
      transition={{
        duration: 0.5,
        delay: shouldReduceMotion ? 0 : (index % 8) * 0.045,
        ease: easeOut,
      }}
      className="group mb-6 inline-block w-full break-inside-avoid rounded-3xl border border-border/60 bg-card p-7 shadow-elegant transition-shadow duration-300 will-change-transform hover:shadow-float md:p-8"
    >
      <header className="flex items-start gap-4">
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-medium transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${tone}`}
        >
          {initialOf(story.name, story.anonymous)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.95rem] font-medium leading-tight">
            {story.anonymous ? "Anonymous" : story.name}
          </p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {story.city} &middot; {story.state}
          </p>
        </div>
        <Badge
          className={`shrink-0 border-0 transition-shadow duration-300 group-hover:shadow-[0_0_18px_oklch(0.755_0.165_55/0.35)] ${DREAM_COLORS[story.dream]}`}
        >
          {story.dream}
        </Badge>
      </header>

      <div className="my-5 h-px bg-border/60" />

      <p className="font-display text-[1rem] leading-[1.65] text-foreground/85 md:text-[1.05rem]">
        {story.story}
      </p>

      <footer className="mt-6 flex items-center justify-between">
        <span className="px-2 py-1 text-sm text-muted-foreground">
          {story.sharedAt}
        </span>
        <button
          onClick={share}
          aria-label="Share story"
          className="rounded-full p-2 text-muted-foreground transition-all duration-300 hover:bg-muted hover:text-foreground active:scale-95"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </footer>
    </motion.article>
  );
}
