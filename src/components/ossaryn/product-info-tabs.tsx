import { useState } from "react";
import { AlertCircle, Check, ShieldCheck } from "lucide-react";

import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

type InfoTabId = "ingredients" | "usage" | "transparency";

const INFO_TABS: { id: InfoTabId; label: string }[] = [
  { id: "ingredients", label: "Ingredients & allergens" },
  { id: "usage", label: "Usage & cautions" },
  { id: "transparency", label: "Transparency & quality" },
];

type ProductInfoTabsProps = {
  product: Product;
};

export function ProductInfoTabs({ product }: ProductInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<InfoTabId>("ingredients");

  return (
    <section
      aria-labelledby="product-info-heading"
      className="section-spacing border-y border-border bg-card"
    >
      <div className="page-container">
        <div className="mb-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="section-kicker mb-3">Inspectable product documentation</p>
            <h2
              id="product-info-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
            >
              Clear details before you add to bag.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-muted-foreground lg:text-right">
            All ingredient outlines, usage notes, and quality steps below are illustrative concept
            templates—never fabricated lab claims.
          </p>
        </div>

        <div
          role="tablist"
          aria-label={`Inspectable information for ${product.name}`}
          className="mb-8 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {INFO_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`pdp-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`pdp-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "min-h-10 rounded-sm px-4 py-2 font-display text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-transparent text-muted-foreground hover:bg-stone-wash hover:text-ink",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "ingredients" && (
          <div
            role="tabpanel"
            id="pdp-panel-ingredients"
            aria-labelledby="pdp-tab-ingredients"
            className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr]"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                Illustrative ingredient architecture
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                Every active material, delivery format, and excipient would be disclosed in plain
                English without proprietary blend groupings.
              </p>

              <div className="mt-6 divide-y divide-border border-y border-border">
                {product.ingredients.map((row) => (
                  <div
                    key={row.name}
                    className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start"
                  >
                    <div>
                      <p className="font-display text-sm font-semibold text-ink">{row.name}</p>
                      <p className="mt-1 text-xs font-medium text-earth">{row.role}</p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{row.note}</p>
                    </div>
                    <p className="font-display text-xs font-medium text-ink sm:text-right">
                      {row.illustrativeAmount}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-border bg-background p-6">
              <p className="section-kicker mb-2">Allergens &amp; dietary visibility</p>
              <h3 className="font-display text-lg font-semibold text-ink">
                {product.allergens.dietaryFormat}
              </h3>

              <dl className="mt-5 space-y-4 border-t border-border pt-5 text-sm">
                <div>
                  <dt className="font-display text-xs font-semibold text-ink">
                    Allergen-free claims
                  </dt>
                  <dd className="mt-1 leading-6 text-muted-foreground">
                    {product.allergens.freeFromNote}
                  </dd>
                </div>
                <div className="border-t border-border pt-4">
                  <dt className="font-display text-xs font-semibold text-ink">
                    Shared-facility disclosure
                  </dt>
                  <dd className="mt-1 leading-6 text-muted-foreground">
                    {product.allergens.crossContactNote}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === "usage" && (
          <div
            role="tabpanel"
            id="pdp-panel-usage"
            aria-labelledby="pdp-tab-usage"
            className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                Illustrative everyday usage directions
              </h3>
              <dl className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                <div className="border border-border bg-background p-5">
                  <dt className="font-display text-xs font-semibold tracking-wide text-earth">
                    Serving size
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-ink">{product.usage.servingSize}</dd>
                </div>
                <div className="border border-border bg-background p-5">
                  <dt className="font-display text-xs font-semibold tracking-wide text-earth">
                    Routine timing
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-ink">{product.usage.timing}</dd>
                </div>
                <div className="border border-border bg-background p-5">
                  <dt className="font-display text-xs font-semibold tracking-wide text-earth">
                    Preparation
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-ink">{product.usage.preparation}</dd>
                </div>
                <div className="border border-border bg-background p-5">
                  <dt className="font-display text-xs font-semibold tracking-wide text-earth">
                    Storage guidance
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-ink">{product.usage.storage}</dd>
                </div>
              </dl>
            </div>

            <div className="border border-border bg-stone-wash/60 p-6">
              <div className="flex items-center gap-2 text-ink">
                <AlertCircle className="h-4 w-4 text-earth" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold">Relevant cautions</h3>
              </div>
              <ul className="mt-4 space-y-3 border-t border-border pt-4">
                {product.cautions.map((caution) => (
                  <li
                    key={caution}
                    className="flex items-start gap-2.5 text-sm leading-6 text-ink/90"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{caution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "transparency" && (
          <div
            role="tabpanel"
            id="pdp-panel-transparency"
            aria-labelledby="pdp-tab-transparency"
            className="grid gap-6 md:grid-cols-2"
          >
            <div className="border border-border bg-background p-6">
              <p className="font-display text-xs font-semibold tracking-wide text-earth">
                01 · Batch documentation model
              </p>
              <p className="mt-2.5 text-sm leading-6 text-ink">
                {product.transparency.batchRecordModel}
              </p>
            </div>
            <div className="border border-border bg-background p-6">
              <p className="font-display text-xs font-semibold tracking-wide text-earth">
                02 · Origin &amp; ingredient naming
              </p>
              <p className="mt-2.5 text-sm leading-6 text-ink">
                {product.transparency.originApproach}
              </p>
            </div>
            <div className="border border-border bg-background p-6">
              <p className="font-display text-xs font-semibold tracking-wide text-earth">
                03 · Packaging rationale
              </p>
              <p className="mt-2.5 text-sm leading-6 text-ink">
                {product.transparency.packagingNote}
              </p>
            </div>
            <div className="border border-border bg-sage-wash/40 p-6">
              <div className="flex items-center gap-2 text-forest">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <p className="font-display text-xs font-semibold tracking-wide">
                  04 · Portfolio verification notice
                </p>
              </div>
              <p className="mt-2.5 text-sm leading-6 text-ink">
                {product.transparency.verificationNote}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
