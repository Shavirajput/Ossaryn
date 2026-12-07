import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HERO_MEDIA, HERO_PRINCIPLES } from "@/data/ossaryn";
import { MediaFrame } from "./media-frame";

export function HeroSection() {
  return (
    <>
      <section aria-labelledby="hero-heading" className="bg-background">
        <div className="page-container grid items-stretch gap-10 py-10 md:grid-cols-[0.95fr_1.05fr] md:gap-12 md:py-16 lg:gap-16 lg:py-20">
          <div className="flex flex-col justify-between py-2 md:py-4">
            <div>
              <p className="mb-6 flex items-center gap-3 text-xs font-medium tracking-wide text-earth">
                <span>Thoughtful nutrition</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span>Everyday wellness</span>
              </p>

              <h1
                id="hero-heading"
                className="max-w-xl text-balance font-display text-[clamp(2.35rem,4.3vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
              >
                Nutrition that makes room for real life.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-[1.0625rem] sm:leading-8">
                Ossaryn is a considered wellness concept shaped around clear product information,
                practical label education, and steady daily routines—without inflated claims.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none whitespace-nowrap"
                >
                  <Link to="/shop">
                    Explore the concept range
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-sm border-primary/30 bg-transparent px-6 font-display text-sm font-medium text-ink shadow-none hover:bg-stone-wash hover:text-ink whitespace-nowrap"
                >
                  <Link to="/about">Our philosophy</Link>
                </Button>
              </div>
            </div>

            <div className="mt-10 border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
              <p>
                No overstated promises or invented reviews—just transparent concept design built
                around clarity and restraint.
              </p>
            </div>
          </div>

          <figure className="flex min-w-0 flex-col">
            <MediaFrame
              src={HERO_MEDIA.imageUrl}
              alt={HERO_MEDIA.imageAlt}
              fallbackTitle="Ossaryn Editorial Vessels"
              aspectClassName="aspect-[4/3] md:h-full md:min-h-[28rem] lg:min-h-[34rem]"
              priority
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-muted-foreground">
              <span>{HERO_MEDIA.caption}</span>
              <span className="hidden sm:inline">Toronto concept studio</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-label="Ossaryn guiding principles"
        className="border-y border-border bg-stone-wash"
      >
        <div className="page-container grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HERO_PRINCIPLES.map((principle) => (
            <div key={principle.title} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <p className="font-display text-sm font-semibold text-ink">{principle.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{principle.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
