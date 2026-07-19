import { useMemo } from "react";
import { Reveal } from "@/components/Reveal";

const DREAMS = [
  "Doctor", "Teacher", "Scientist", "IAS Officer", "Engineer",
  "Pilot", "Researcher", "Nurse", "Artist", "Entrepreneur",
  "Architect", "Lawyer", "Journalist", "Professor", "Designer",
  "Civil Servant", "Software Engineer", "Chartered Accountant",
  "Diplomat", "Astronaut", "Musician", "Chef", "Athlete",
  "Economist", "Psychologist", "Filmmaker", "Farmer", "Historian",
];

const TONES = [
  "bg-saffron/12 text-foreground/85 border-saffron/20",
  "bg-india-green/12 text-foreground/85 border-india-green/25",
  "bg-card text-foreground/80 border-border/60",
  "bg-primary/[0.06] text-foreground/85 border-primary/10",
];

// Deterministic pseudo-random per-index so SSR & client match.
function seeded(i: number, salt: number) {
  return ((Math.sin(i * 12.9898 + salt) * 43758.5453) % 1 + 1) % 1;
}

export function DreamsAcrossIndia() {
  const chips = useMemo(
    () =>
      DREAMS.map((d, i) => {
        const size = seeded(i, 1); // 0..1
        const blur = seeded(i, 2) < 0.22;
        const delay = seeded(i, 3) * 8;
        const dur = 8 + seeded(i, 4) * 8;
        const tone = TONES[i % TONES.length];
        const scale =
          size > 0.75 ? "text-lg md:text-xl px-5 py-2.5" :
          size > 0.4 ? "text-sm md:text-base px-4 py-2" :
          "text-xs md:text-sm px-3 py-1.5";
        return { d, blur, delay, dur, tone, scale, i };
      }),
    [],
  );

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-muted-foreground">
            Dreams across India
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            A country full of quiet ambitions.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Some dreams are loud. Most are whispered. All of them deserve
            a fair chance.
          </p>
        </Reveal>

        <div className="relative mt-14 min-h-[360px]">
          <div className="pointer-events-none absolute inset-x-0 -top-6 h-24 bg-gradient-to-b from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-x-0 -bottom-6 h-24 bg-gradient-to-t from-background to-transparent z-10" />

          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {chips.map((c) => (
              <span
                key={c.d}
                style={{
                  animationDelay: `${c.delay}s`,
                  animationDuration: `${c.dur}s`,
                  filter: c.blur ? "blur(1.2px)" : undefined,
                  opacity: c.blur ? 0.55 : 1,
                }}
                className={`inline-block cursor-default rounded-full border font-medium transition-all duration-500 hover:scale-110 hover:blur-0 hover:opacity-100 hover:shadow-elegant ${c.i % 2 === 0 ? "animate-floaty" : "animate-floaty-alt"} ${c.tone} ${c.scale}`}
              >
                {c.d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
