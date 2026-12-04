import { useState } from "react";

import { REPLENISHMENT_OPTIONS, type ReplenishmentCadence } from "@/data/ossaryn";
import { cn } from "@/lib/utils";

export function ReplenishmentSection() {
  const [selectedCadence, setSelectedCadence] =
    useState<Exclude<ReplenishmentCadence, "one-time">>("45-days");

  const activeOption =
    REPLENISHMENT_OPTIONS.find((item) => item.id === selectedCadence) ?? REPLENISHMENT_OPTIONS[0];

  return (
    <section
      id="replenishment"
      aria-labelledby="replenishment-heading"
      className="section-spacing bg-background"
    >
      <div className="page-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        <div>
          <p className="section-kicker mb-3">Optional replenishment</p>
          <h2
            id="replenishment-heading"
            className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
          >
            A routine should always stay yours.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
            One-time purchase is the default across every Ossaryn concept product. In a live store,
            customers who prefer automatic restocking would choose a cadence deliberately—with
            advance reminders and single-click skip, pause, or cancel controls.
          </p>

          <dl className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <dt className="font-display text-sm font-semibold text-ink">
                No subscription by default
              </dt>
              <dd className="mt-1 text-xs leading-5 text-muted-foreground">
                Single purchase stays pre-selected unless you actively opt into replenishment.
              </dd>
            </div>
            <div>
              <dt className="font-display text-sm font-semibold text-ink">Preview mode only</dt>
              <dd className="mt-1 text-xs leading-5 text-muted-foreground">
                No recurring orders, billing schedules, or memberships exist on this concept site.
              </dd>
            </div>
          </dl>
        </div>

        <div className="border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
            <h3 className="font-display text-base font-semibold text-ink">
              Cadence selector preview
            </h3>
            <span className="text-xs text-muted-foreground">Illustrative control</span>
          </div>

          <div
            role="radiogroup"
            aria-label="Preview replenishment cadence options"
            className="mt-5 grid gap-2.5 sm:grid-cols-3"
          >
            {REPLENISHMENT_OPTIONS.map((option) => {
              const isSelected = option.id === selectedCadence;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedCadence(option.id)}
                  className={cn(
                    "flex min-h-16 flex-col justify-between border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    isSelected
                      ? "border-forest bg-sage-wash/45 text-ink"
                      : "border-border bg-background text-muted-foreground hover:bg-stone-wash/60 hover:text-ink",
                  )}
                >
                  <span className="font-display text-sm font-semibold text-ink">
                    {option.label}
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">{option.intervalNote}</span>
                </button>
              );
            })}
          </div>

          {activeOption && (
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-sm leading-6 text-ink">{activeOption.summary}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                In a live account portal, this cadence could be adjusted, skipped, or ended before
                any renewal date.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
