import { useState } from "react";
import { Check } from "lucide-react";

import { TRANSPARENCY_TABS } from "@/data/ossaryn";
import { cn } from "@/lib/utils";

export function TransparencySection() {
  const [activeTabId, setActiveTabId] = useState(TRANSPARENCY_TABS[0]?.id ?? "label");
  const activeTab = TRANSPARENCY_TABS.find((tab) => tab.id === activeTabId) ?? TRANSPARENCY_TABS[0];

  return (
    <section
      id="transparency"
      aria-labelledby="transparency-heading"
      className="section-spacing bg-background"
    >
      <div className="page-container grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <p className="section-kicker mb-3">Information, in the open</p>
          <h2
            id="transparency-heading"
            className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
          >
            Good decisions start with legible details.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">
            Before any commercial nutrition product could be offered, its ingredients, serving
            directions, cautions, quality documentation, and wording would need to be verified for
            each market and explained clearly.
          </p>

          <p className="mt-6 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
            Proposed concept standards only—no live formulations, test reports, or third-party
            certifications are claimed or implied.
          </p>
        </div>

        <div className="min-w-0">
          <div
            role="tablist"
            aria-label="Transparency and quality standards"
            className="flex flex-wrap gap-2 border-b border-border pb-4"
          >
            {TRANSPARENCY_TABS.map((tab) => {
              const selected = tab.id === activeTab?.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`transparency-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`transparency-panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={cn(
                    "min-h-10 rounded-sm px-4 py-2 font-display text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "bg-transparent text-muted-foreground hover:bg-stone-wash hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab && (
            <div
              role="tabpanel"
              id={`transparency-panel-${activeTab.id}`}
              aria-labelledby={`transparency-tab-${activeTab.id}`}
              className="pt-6"
            >
              <h3 className="font-display text-xl font-semibold text-ink">{activeTab.heading}</h3>
              <p className="mt-2.5 max-w-2xl text-sm leading-6 text-muted-foreground">
                {activeTab.summary}
              </p>

              <ul className="mt-6 divide-y divide-border border-y border-border">
                {activeTab.items.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 py-4">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span className="text-sm leading-6 text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
