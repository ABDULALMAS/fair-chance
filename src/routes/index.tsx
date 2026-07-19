import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { WhyThisWall } from "@/components/sections/WhyThisWall";
import { DreamsAcrossIndia } from "@/components/sections/DreamsAcrossIndia";
import { MeaningfulStats } from "@/components/sections/MeaningfulStats";
import { QuotesCarousel } from "@/components/sections/QuotesCarousel";
import { WhyItMatters } from "@/components/sections/WhyItMatters";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { IndiaMap } from "@/components/sections/IndiaMap";
import { StoryWall } from "@/components/sections/StoryWall";
import { Footer } from "@/components/sections/Footer";
import { ShareStoryModal } from "@/components/ShareStoryModal";
import { ReadingProgress } from "@/components/ReadingProgress";
import { DreamCounter } from "@/components/DreamCounter";
import { Toaster } from "@/components/ui/sonner";
import { useStoriesStore } from "@/store/stories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Wall of Aspirations — Every Dream Deserves a Fair Chance" },
      {
        name: "description",
        content: "An independent civic tribute to India's students.",
      },

      // Open Graph
      {
        property: "og:title",
        content: "The Wall of Aspirations",
      },
      {
        property: "og:description",
        content: "Millions prepare. Every dream deserves a fair chance.",
      },
      {
        property: "og:image",
        content: "https://fair-chance-three.vercel.app/og-image.png",
      },
      {
        property: "og:image:width",
        content: "1200",
      },
      {
        property: "og:image:height",
        content: "630",
      },
      {
        property: "og:image:type",
        content: "image/png",
      },

      // Twitter
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:image",
        content: "https://fair-chance-three.vercel.app/og-image.png",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const [open, setOpen] = useState(false);
  const fetchStories = useStoriesStore((s) => s.fetchStories);

  useEffect(() => {
    void fetchStories();
  }, [fetchStories]);

  const scrollToWall = () => {
    document.getElementById("story-wall")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative">
      <ReadingProgress />
      <Hero onShareClick={() => setOpen(true)} onReadClick={scrollToWall} />
      <WhyThisWall />
      <DreamsAcrossIndia />
      <MeaningfulStats />
      <QuotesCarousel />
      <WhyItMatters />
      <JourneyTimeline />
      <IndiaMap onShareClick={() => setOpen(true)} />
      <StoryWall onShareClick={() => setOpen(true)} />
      <Footer />
      <ShareStoryModal open={open} onOpenChange={setOpen} />
      <DreamCounter />
      <Toaster />
    </main>
  );
}
