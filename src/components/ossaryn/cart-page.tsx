import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Heart, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useStorefront } from "@/context/storefront-context";
import { formatCadenceLabel, formatPrice } from "@/data/products";
import {
  FREE_STANDARD_SHIPPING_THRESHOLD,
  calculateOrderTotals,
  formatExactCurrency,
} from "@/lib/checkout";
import { MediaFrame } from "./media-frame";

export function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    promoCode,
    updateQuantity,
    removeLine,
    clearCart,
    addToCart,
    applyPromoCode,
    clearPromoCode,
  } = useStorefront();
  const { wishlistProducts } = useAuth();

  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const totals = calculateOrderTotals(cartSubtotal, "standard", promoCode);
  const amountToFreeShipping = Math.max(
    0,
    FREE_STANDARD_SHIPPING_THRESHOLD - (totals.subtotal - totals.discount),
  );

  const handlePromoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = applyPromoCode(promoInput);
    setPromoFeedback(result);
    if (result.ok) {
      setPromoInput("");
    }
  };

  return (
    <div className="bg-background">
      <section aria-labelledby="cart-page-heading" className="border-b border-border bg-ivory">
        <div className="page-container py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              to="/"
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              Shopping Bag
            </span>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker mb-2">Shopping bag</p>
              <h1
                id="cart-page-heading"
                className="font-display text-4xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-5xl"
              >
                Shopping Bag{" "}
                <span className="font-sans text-xl font-normal tabular-nums text-muted-foreground">
                  ({cartCount})
                </span>
              </h1>
            </div>

            <Link
              to="/shop"
              className="inline-flex min-h-10 items-center gap-2 font-display text-xs font-medium text-forest transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Continue shopping</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="page-container">
          {cart.length === 0 ? (
            <div className="space-y-12">
              <div className="border border-border bg-card px-6 py-16 text-center">
                <ShoppingBag className="mx-auto h-9 w-9 text-sage" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-semibold text-ink">
                  Your shopping bag is currently empty.
                </h2>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-6 text-muted-foreground">
                  Explore Ossaryn&apos;s illustrative daily foundations, active living, and targeted
                  wellness concepts to preview quantities, totals, and our demo checkout flow.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="h-11 rounded-sm px-6 font-display text-xs font-medium shadow-none whitespace-nowrap"
                  >
                    <Link to="/shop">
                      <span>Continue Shopping</span>
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
                  >
                    <Link to="/wishlist">
                      <Heart className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      <span>View wishlist ({wishlistProducts.length})</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.28fr_0.72fr] lg:items-start lg:gap-12">
              {/* Itemized bag lines */}
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <p className="font-display text-xs font-semibold tracking-wide text-earth">
                    Selected concept items
                  </p>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:underline"
                  >
                    Clear bag
                  </button>
                </div>

                <div className="divide-y divide-border border-b border-border">
                  {cart.map((line) => (
                    <div
                      key={`${line.product.id}-${line.cadence}`}
                      className="grid gap-5 py-6 sm:grid-cols-[6.5rem_minmax(0,1fr)_auto] sm:items-start"
                    >
                      <Link
                        to="/products/$slug"
                        params={{ slug: line.product.slug }}
                        className="block w-24 shrink-0 sm:w-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <MediaFrame
                          src={line.product.imageUrl}
                          alt={line.product.imageAlt}
                          fallbackTitle={line.product.name}
                          aspectClassName="aspect-square"
                        />
                      </Link>

                      <div className="min-w-0">
                        <p className="text-xs text-earth">
                          {line.product.categoryLabel} · {line.product.format}
                        </p>
                        <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                          <Link
                            to="/products/$slug"
                            params={{ slug: line.product.slug }}
                            className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                          >
                            {line.product.name}
                          </Link>
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Variant: {line.product.format} · {formatCadenceLabel(line.cadence)}
                        </p>
                        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                          {formatPrice(line.product.price)} CAD each
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          <div className="inline-flex items-center border border-border bg-card">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${line.product.name}`}
                              onClick={() => updateQuantity(line.product.id, line.cadence, -1)}
                              className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-stone-wash focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-10 text-center font-display text-sm font-medium tabular-nums text-ink">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${line.product.name}`}
                              onClick={() => updateQuantity(line.product.id, line.cadence, 1)}
                              className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-stone-wash focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label={`Remove ${line.product.name} from bag`}
                            onClick={() => removeLine(line.product.id, line.cadence)}
                            className="inline-flex min-h-10 items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>

                      <p className="font-display text-base font-semibold tabular-nums text-ink sm:text-right">
                        {formatExactCurrency(line.product.price * line.quantity)}{" "}
                        <span className="font-sans text-xs font-normal text-muted-foreground">
                          CAD
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sticky Order Summary */}
              <aside className="border border-border bg-card p-6 sm:p-8 lg:sticky lg:top-24">
                <p className="section-kicker mb-2">Order summary</p>
                <h2 className="font-display text-xl font-semibold text-ink">Estimated total</h2>

                {/* Promo code preview */}
                <div className="mt-5 border-t border-border pt-5">
                  {promoCode ? (
                    <div className="flex items-center justify-between gap-2 border border-forest/30 bg-sage-wash/40 px-3 py-2 text-xs">
                      <span className="font-display font-semibold text-forest">
                        Code {promoCode} applied
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          clearPromoCode();
                          setPromoFeedback(null);
                        }}
                        aria-label="Remove concept promo code"
                        className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-ink"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handlePromoSubmit} noValidate className="space-y-2">
                      <label
                        htmlFor="cart-promo-code"
                        className="block font-display text-xs font-semibold text-ink"
                      >
                        Concept discount code
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="cart-promo-code"
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            if (promoFeedback) setPromoFeedback(null);
                          }}
                          placeholder="Try WELLNESS10"
                          className="h-10 min-w-0 flex-1 rounded-sm border border-border bg-background px-3 text-xs uppercase text-ink placeholder:normal-case placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                        <Button
                          type="submit"
                          variant="outline"
                          className="h-10 shrink-0 rounded-sm border-border bg-background px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                        >
                          Apply
                        </Button>
                      </div>
                    </form>
                  )}
                  {promoFeedback && (
                    <p
                      role={promoFeedback.ok ? "status" : "alert"}
                      className={`mt-2 text-xs ${promoFeedback.ok ? "text-forest" : "text-destructive"}`}
                    >
                      {promoFeedback.message}
                    </p>
                  )}
                </div>

                {/* Totals breakdown */}
                <dl className="mt-5 space-y-3 border-y border-border py-5 text-sm">
                  <div className="flex items-baseline justify-between">
                    <dt className="text-muted-foreground">Subtotal ({cartCount} items)</dt>
                    <dd className="font-display font-medium tabular-nums text-ink">
                      {formatExactCurrency(totals.subtotal)} CAD
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-muted-foreground">
                      Discount{totals.promoCode ? ` (${totals.promoCode})` : ""}
                    </dt>
                    <dd className="font-display font-medium tabular-nums text-forest">
                      {totals.discount > 0
                        ? `-${formatExactCurrency(totals.discount)} CAD`
                        : "$0.00 CAD"}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-muted-foreground">Shipping estimate</dt>
                    <dd className="font-display font-medium tabular-nums text-ink">
                      {totals.shipping === 0
                        ? "Complimentary"
                        : `${formatExactCurrency(totals.shipping)} CAD`}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-muted-foreground">Estimated tax (illustrative)</dt>
                    <dd className="font-display font-medium tabular-nums text-ink">
                      {formatExactCurrency(totals.tax)} CAD
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-border pt-3">
                    <dt className="font-display font-semibold text-ink">Estimated total</dt>
                    <dd className="font-display text-xl font-semibold tabular-nums text-ink">
                      {formatExactCurrency(totals.total)}{" "}
                      <span className="font-sans text-xs font-normal text-muted-foreground">
                        CAD
                      </span>
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {amountToFreeShipping > 0
                    ? `Add ${formatExactCurrency(amountToFreeShipping)} CAD more to preview complimentary standard shipping.`
                    : "Qualifies for complimentary standard shipping preview ($75+ CAD)."}
                </p>

                <Button
                  asChild
                  size="lg"
                  className="mt-5 h-12 w-full rounded-sm font-display text-sm font-medium shadow-none whitespace-nowrap"
                >
                  <Link to="/checkout">
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  Demo checkout preview only—no real payment is collected and no physical shipment
                  is dispatched.
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs">
                  <Link
                    to="/wishlist"
                    className="font-display font-medium text-forest hover:text-ink"
                  >
                    Saved wishlist ({wishlistProducts.length})
                  </Link>
                  <Link to="/shipping-returns" className="text-muted-foreground hover:text-ink">
                    Shipping &amp; Returns
                  </Link>
                </div>
              </aside>
            </div>
          )}

          {/* Optional Saved Wishlist quick-add strip */}
          {wishlistProducts.length > 0 && (
            <div className="mt-16 border-t border-border pt-10">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <div>
                  <p className="section-kicker mb-1">From your wishlist</p>
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Move saved items into your bag
                  </h2>
                </div>
                <Link
                  to="/wishlist"
                  className="font-display text-xs font-medium text-forest hover:text-ink"
                >
                  Open full wishlist
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {wishlistProducts.slice(0, 3).map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4 border border-border bg-card p-4"
                  >
                    <div className="min-w-0">
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="block truncate font-display text-sm font-semibold text-ink hover:text-forest"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                        {formatPrice(product.price)} CAD
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => addToCart(product, "one-time", 1)}
                      className="h-9 shrink-0 rounded-sm border-border bg-transparent px-3 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                    >
                      Add
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
