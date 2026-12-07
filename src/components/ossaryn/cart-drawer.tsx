import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  formatCadenceLabel,
  formatPrice,
  type CartLine,
  type ReplenishmentCadence,
} from "@/data/ossaryn";
import { MediaFrame } from "./media-frame";

type CartDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartLine[];
  totalCount: number;
  subtotal: number;
  onUpdateQuantity: (productId: string, cadence: ReplenishmentCadence, delta: number) => void;
  onRemoveLine: (productId: string, cadence: ReplenishmentCadence) => void;
};

export function CartDrawer({
  open,
  onOpenChange,
  items,
  totalCount,
  subtotal,
  onUpdateQuantity,
  onRemoveLine,
}: CartDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full max-w-lg border-l border-border bg-background p-0 sm:max-w-lg"
      >
        <div className="flex h-full flex-col">
          <SheetHeader className="border-b border-border px-6 py-5 pr-14 text-left">
            <SheetTitle className="font-display text-2xl font-semibold text-ink">
              Concept bag{" "}
              <span className="font-sans text-sm font-normal tabular-nums text-muted-foreground">
                ({totalCount})
              </span>
            </SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground">
              Illustrative items only. Demo checkout preview—no real payments are processed.
            </SheetDescription>
          </SheetHeader>

          {items.length === 0 ? (
            <div className="grid flex-1 place-content-center px-6 text-center">
              <ShoppingBag className="mx-auto h-8 w-8 text-sage" aria-hidden="true" />
              <p className="mt-4 font-display text-lg font-semibold text-ink">
                Your concept bag is empty.
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                Add any illustrative product from the homepage or Shop collection to preview bag
                controls and totals.
              </p>
              <Button
                type="button"
                className="mt-6 h-11 rounded-sm font-display text-sm font-medium shadow-none"
                onClick={() => onOpenChange(false)}
              >
                Continue exploring
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-6">
                {items.map((line) => (
                  <div
                    key={`${line.product.id}-${line.cadence}`}
                    className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-start gap-4 border-b border-border py-5"
                  >
                    <Link
                      to="/products/$slug"
                      params={{ slug: line.product.slug }}
                      onClick={() => onOpenChange(false)}
                      aria-label={`View ${line.product.name} product page`}
                      className="block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <MediaFrame
                        src={line.product.imageUrl}
                        alt={line.product.imageAlt}
                        fallbackTitle={line.product.name}
                        aspectClassName="aspect-square"
                      />
                    </Link>

                    <div className="min-w-0">
                      <Link
                        to="/products/$slug"
                        params={{ slug: line.product.slug }}
                        onClick={() => onOpenChange(false)}
                        className="block truncate font-display text-sm font-semibold text-ink transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                      >
                        {line.product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {formatCadenceLabel(line.cadence)}
                      </p>
                      <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                        {formatPrice(line.product.price)} CAD each
                      </p>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="inline-flex items-center border border-border bg-card">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${line.product.name}`}
                            onClick={() => onUpdateQuantity(line.product.id, line.cadence, -1)}
                            className="inline-flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-stone-wash focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span
                            className="w-8 text-center text-xs font-medium tabular-nums text-ink"
                            aria-label="Quantity"
                          >
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${line.product.name}`}
                            onClick={() => onUpdateQuantity(line.product.id, line.cadence, 1)}
                            className="inline-flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-stone-wash focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove ${line.product.name} from bag`}
                          onClick={() => onRemoveLine(line.product.id, line.cadence)}
                          className="inline-flex h-8 items-center gap-1 px-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <p className="pt-0.5 font-display text-sm font-semibold tabular-nums text-ink">
                      {formatPrice(line.product.price * line.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border bg-card px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-sm font-semibold text-ink">
                    Illustrative subtotal
                  </span>
                  <span className="font-display text-lg font-semibold tabular-nums text-ink">
                    {formatPrice(subtotal)}{" "}
                    <span className="font-sans text-xs font-normal text-muted-foreground">CAD</span>
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-5 text-muted-foreground">
                  Demo checkout preview—no real payment is charged and no physical parcel is
                  dispatched.
                </p>
                <div className="mt-4 grid gap-2">
                  <Button
                    asChild
                    className="h-11 w-full rounded-sm font-display text-sm font-medium shadow-none"
                  >
                    <Link to="/checkout" onClick={() => onOpenChange(false)}>
                      Proceed to Checkout
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 w-full rounded-sm border-border bg-transparent font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                  >
                    <Link to="/cart" onClick={() => onOpenChange(false)}>
                      View full shopping bag
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
