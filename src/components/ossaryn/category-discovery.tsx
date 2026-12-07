import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { DISCOVERY_CATEGORIES, type CategoryId } from "@/data/ossaryn";

type CategoryDiscoveryProps = {
  onSelectCategory?: (category: CategoryId) => void;
};

const DISCOVERY_ROUTES = {
  foundations: "/collections/daily-foundations" as const,
  active: "/collections/active-living" as const,
  evening: "/collections/targeted-wellness" as const,
  all: "/about" as const,
  hydration: "/collections/targeted-wellness" as const,
};

export function CategoryDiscovery({ onSelectCategory }: CategoryDiscoveryProps) {
  return (
    <section
      id="shop"
      aria-labelledby="discovery-heading"
      className="section-spacing bg-background"
    >
      <div className="page-container">
        <div className="mb-10 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.68fr)] md:items-end md:gap-12">
          <div>
            <p className="section-kicker mb-3">Product discovery</p>
            <h2
              id="discovery-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
            >
              Start with what fits your day.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground md:justify-self-end">
            A disciplined four-part structure organized around ordinary routines—not an overwhelming
            wall of overlapping bottles.
          </p>
        </div>

        <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {DISCOVERY_CATEGORIES.map((item) => {
            const destination = DISCOVERY_ROUTES[item.id];
            return (
              <Link
                key={item.title}
                to={destination}
                onClick={() => {
                  if (item.filterCategory && onSelectCategory) {
                    onSelectCategory(item.filterCategory);
                  }
                }}
                className="group flex min-h-48 flex-col justify-between border-b border-border py-7 transition-colors hover:bg-stone-wash/60 sm:px-6 sm:odd:border-r lg:border-r lg:last:border-r-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-medium tabular-nums text-earth">
                    {item.index}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
