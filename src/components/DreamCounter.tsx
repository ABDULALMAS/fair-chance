import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { Sparkles, Sprout, Star, Heart } from "lucide-react";
import { STORIES } from "@/data/stories";

const ICONS = [Sprout, Sparkles, Star, Heart];

const PHRASES = [
  (dream: string, state: string) => `A future ${dream.toLowerCase()} from ${state} just shared a dream.`,
  (dream: string, state: string) => `A future ${dream.toLowerCase()} from ${state} joined the wall.`,
  (dream: string, state: string) => `Someone in ${state} is preparing to become a ${dream.toLowerCase()}.`,
  (dream: string, state: string) => `A quiet dream from ${state}: to become a ${dream.toLowerCase()}.`,
];

/**
 * Subtle, ambient toast that rotates through dummy stories every 8-12s.
 * Makes the wall feel alive without being loud.
 */
export function DreamCounter() {
  const idxRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let timeoutId: number;

    const tick = () => {
      const story = STORIES[idxRef.current % STORIES.length];
      idxRef.current++;
      const Icon = ICONS[idxRef.current % ICONS.length];
      const phrase =
        PHRASES[idxRef.current % PHRASES.length](story.dream, story.state);

      toast(phrase, {
        icon: <Icon className="h-4 w-4 text-saffron" />,
        duration: 5200,
        className:
          "border border-border/60 bg-card/95 backdrop-blur shadow-elegant",
      });

      timeoutId = window.setTimeout(tick, 8000 + Math.random() * 4000);
    };

    // First toast after 5s so it doesn't fire on load.
    timeoutId = window.setTimeout(tick, 5000);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return null;
}
