import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  REPLENISHMENT_OPTIONS,
  formatPrice,
  type Product,
  type ReplenishmentCadence,
} from "@/data/ossaryn";
import { cn } from "@/lib/utils";
import { MediaFrame } from "./media-frame";

type ProductDetailSheetProps = {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, cadence: ReplenishmentCadence) => void;
};

export function ProductDetailSheet({ product, onClose, onAddToCart }: ProductDetailSheetProps) {
  const [cadence, setCadence] = useState<ReplenishmentCadence>("one-time");

  useEffect(() => {
    setCadence("one-time");
  }, [product?.id]);

  return (
    <Sheet open={product !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full max-w-lg border-l border-border bg-background p-0 sm:max-w-lg"
      >
        {product && (
          <div className="flex h-full flex-col">
            <SheetHeader className="border-b border-border px-6 py-5 pr-14 text-left">
              <p className="text-xs text-earth">
                {product.categoryLabel} · {product.format}
              </p>
              <SheetTitle className="mt-1 font-display text-2xl font-semibold text-ink">
                {product.name}
              </SheetTitle>
              <SheetDescription className="text-xs text-muted-foreground">
                {product.servingSummary}
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <MediaFrame
                src={product.imageUrl}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                aspectClassName="aspect-[4/3]"
              />

              <div className="mt-5 flex items-baseline justify-between border-b border-border pb-4">
                <span className="text-xs font-medium text-muted-foreground">
                  Illustrative sample price
                </span>
                <span className="font-display text-xl font-semibold tabular-nums text-ink">
                  {formatPrice(product.price)}{" "}
                  <span className="font-sans text-xs font-normal text-muted-foreground">CAD</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {product.shortDescription}
              </p>

              <div className="mt-6 border-t border-border pt-5">
                <h3 className="font-display text-sm font-semibold text-ink">
                  Proposed label structure
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {product.labelOutline.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-6 text-ink/90"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <h3 className="font-display text-sm font-semibold text-ink">
                  Purchase format preview
                </h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  One-time purchase is always selected by default. Optional replenishment is shown
                  for demonstration only.
                </p>

                <div className="mt-3 grid gap-2">
                  <button
                    type="button"
                    onClick={() => setCadence("one-time")}
                    aria-pressed={cadence === "one-time"}
                    className={cn(
                      "flex min-h-11 items-center justify-between border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                      cadence === "one-time"
                        ? "border-forest bg-sage-wash/45 text-ink"
                        : "border-border bg-card text-muted-foreground hover:text-ink",
                    )}
                  >
                    <span className="font-display font-medium">One-time sample</span>
                    <span className="text-xs">Default</span>
                  </button>

                  <div className="grid grid-cols-3 gap-2">
                    {REPLENISHMENT_OPTIONS.map((option) => {
                      const active = cadence === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setCadence(option.id)}
                          aria-pressed={active}
                          className={cn(
                            "min-h-11 border px-2.5 py-2 text-center font-display text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                            active
                              ? "border-forest bg-sage-wash/45 text-ink"
                              : "border-border bg-card text-muted-foreground hover:text-ink",
                          )}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="mt-6 border border-border bg-stone-wash/70 p-3.5 text-xs leading-5 text-muted-foreground">
                {product.cautionNote}
              </p>
            </div>

            <div className="space-y-2.5 border-t border-border bg-card px-6 py-4">
              <Button
                type="button"
                size="lg"
                onClick={() => {
                  onAddToCart(product, cadence);
                  onClose();
                }}
                className="h-12 w-full justify-between rounded-sm font-display text-sm font-medium shadow-none"
              >
                <span>Add to concept bag</span>
                <span className="inline-flex items-center gap-2 tabular-nums">
                  {formatPrice(product.price)} CAD
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </span>
              </Button>

              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                onClick={onClose}
                className="flex min-h-10 w-full items-center justify-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
              >
                <span>Open full product page</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
