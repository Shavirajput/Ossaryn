import { ArrowRight } from "lucide-react";

import { PHILOSOPHY_PILLARS } from "@/data/ossaryn";

export function BrandPhilosophy() {
  return (
    <section
      id="about"
      aria-labelledby="philosophy-heading"
      className="section-spacing bg-primary text-primary-foreground"
    >
      <div className="page-container grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
        <div className="flex flex-col justify-between">
          <div>
            <p className="mb-3 font-display text-xs font-medium tracking-wide text-sunbeam">
              Why Ossaryn
            </p>
            <h2
              id="philosophy-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-4xl"
            >
              Trust should be designed in from the first line.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 tracking-[0.008em] text-primary-foreground/80">
              Ossaryn is an editorial nutrition brand concept built on a calm premise: make everyday
              wellness easier to understand, easier to evaluate, and easier to sustain—without loud
              promises.
            </p>
          </div>

          <div className="mt-8">
            <a
              href="#transparency"
              className="inline-flex items-center gap-2 font-display text-sm font-medium text-sunbeam underline decoration-sunbeam/50 underline-offset-4 transition-colors hover:decoration-sunbeam focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
            >
              Read our proposed standards
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <div key={pillar.number} className="border-t border-primary-foreground/20 pt-5">
              <p className="font-display text-xs font-medium tabular-nums text-sunbeam">
                {pillar.number}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.01em]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 tracking-[0.008em] text-primary-foreground/80">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
