import { Reveal } from "@/components/Reveal";
import { BookOpen } from "lucide-react";

export function WhyThisWall() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <article className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card p-10 shadow-elegant md:p-14 animate-breathe">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-saffron/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-india-green/10 blur-3xl" />

            <div className="relative flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-saffron/15 text-saffron">
                <BookOpen className="h-5 w-5" />
              </div>
              <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                Editor's note
              </p>
            </div>

            <h2 className="relative mt-6 font-display text-3xl leading-tight md:text-4xl">
              Why this wall exists
            </h2>

            <div className="relative mt-6 space-y-5 text-[1.05rem] leading-relaxed text-foreground/85">
              <p>
                Across India, students, parents and citizens are once again
                discussing fairness, transparency and trust in education.
              </p>
              <p>
                This wall is a place to celebrate the dreams behind every
                examination and remind ourselves that every student deserves
                a fair opportunity.
              </p>
              <p className="text-sm italic text-muted-foreground">
                This project is inspired by the current nationwide
                conversation around education and examination integrity, but
                it is an independent civic initiative and is not affiliated
                with any organization or political party.
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
