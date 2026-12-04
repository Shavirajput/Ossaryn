import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { FAQ_ITEMS } from "@/data/ossaryn";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-spacing border-y border-border bg-card"
    >
      <div className="page-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div>
          <p className="section-kicker mb-3">Help &amp; clear answers</p>
          <h2
            id="faq-heading"
            className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
          >
            Straightforward answers before you explore.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
            Everything you need to know about the Ossaryn portfolio concept, illustrative product
            examples, and interactive previews.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left font-display text-base font-semibold text-ink transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    )}
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-5 pr-8">
                    <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
