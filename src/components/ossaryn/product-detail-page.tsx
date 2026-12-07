import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useStorefront } from "@/context/storefront-context";
import { REPLENISHMENT_OPTIONS } from "@/data/ossaryn";
import {
  formatPrice,
  getRelatedProducts,
  type Product,
  type ReplenishmentCadence,
} from "@/data/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";
import { ProductFaq } from "./product-faq";
import { ProductGallery } from "./product-gallery";
import { ProductInfoTabs } from "./product-info-tabs";

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 10;

type ProductDetailPageProps = {
  product: Product;
};

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const { addToCart } = useStorefront();
  const { isInWishlist, toggleWishlist } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [cadence, setCadence] = useState<ReplenishmentCadence>("one-time");
  const [justAddedCount, setJustAddedCount] = useState<number | null>(null);
  const isSaved = isInWishlist(product.id);

  useEffect(() => {
    setQuantity(1);
    setCadence("one-time");
    setJustAddedCount(null);
  }, [product.id]);

  const relatedProducts = getRelatedProducts(product, 3);
  const lineTotal = product.price * quantity;

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(MIN_QUANTITY, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(MAX_QUANTITY, prev + 1));
  };

  const handleAdd = () => {
    addToCart(product, cadence, quantity);
    setJustAddedCount(quantity);
  };

  return (
    <div className="bg-background">
      {/* Breadcrumb bar */}
      <div className="border-b border-border bg-ivory">
        <div className="page-container py-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              to="/"
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to="/shop"
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Shop
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to="/shop"
              search={{ category: product.category }}
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              {product.categoryLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Primary above-the-fold product purchase module */}
      <section aria-labelledby="pdp-product-title" className="section-spacing bg-background">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-start lg:gap-14">
            {/* Left column: Interactive Gallery */}
            <div className="lg:sticky lg:top-24">
              <ProductGallery product={product} />
            </div>

            {/* Right column: Details, Cadence, Quantity & Add to Bag */}
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-earth">{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.format}</span>
                <span aria-hidden="true">·</span>
                <span>{product.conceptFocus}</span>
              </p>

              <h1
                id="pdp-product-title"
                className="mt-3 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.75rem]"
              >
                {product.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 border-y border-border py-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-ink">
                  {formatPrice(product.price)}{" "}
                  <span className="font-sans text-xs font-normal text-muted-foreground">
                    CAD · Illustrative price
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">{product.servingSummary}</p>
              </div>

              <p className="mt-5 text-base leading-7 tracking-[0.008em] text-ink/90">
                {product.longDescription}
              </p>

              {/* Key label outline summary */}
              <div className="mt-6 border-t border-border pt-5">
                <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-earth">
                  Proposed label highlights
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {product.labelOutline.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Purchase format selector */}
              <div className="mt-7 border-t border-border pt-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-sm font-semibold text-ink">
                    Purchase format preview
                  </h2>
                  <span className="text-xs text-muted-foreground">One-time default</span>
                </div>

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
                    <span className="text-xs tabular-nums">{formatPrice(product.price)} CAD</span>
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

              {/* Quantity selector + Add to Bag CTA */}
              <div className="mt-6 grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-stretch">
                <div className="flex items-center justify-between border border-border bg-card sm:justify-start">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={handleDecrement}
                    disabled={quantity <= MIN_QUANTITY}
                    className="inline-flex h-12 w-11 items-center justify-center text-ink transition-colors hover:bg-stone-wash disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    data-testid="pdp-quantity-value"
                    aria-live="polite"
                    className="w-11 text-center font-display text-sm font-semibold tabular-nums text-ink"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={handleIncrement}
                    disabled={quantity >= MAX_QUANTITY}
                    className="inline-flex h-12 w-11 items-center justify-center text-ink transition-colors hover:bg-stone-wash disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <Button
                  type="button"
                  size="lg"
                  onClick={handleAdd}
                  className="h-12 w-full justify-between rounded-sm px-5 font-display text-sm font-medium shadow-none"
                >
                  <span>Add to concept bag</span>
                  <span className="inline-flex items-center gap-2 tabular-nums">
                    {formatPrice(lineTotal)} CAD
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Button>
              </div>

              {justAddedCount !== null && (
                <p role="status" className="mt-3 text-xs font-medium text-forest tabular-nums">
                  Added {justAddedCount} {justAddedCount === 1 ? "item" : "items"} of {product.name}{" "}
                  to your concept bag.
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="outline"
                  aria-pressed={isSaved}
                  onClick={() => toggleWishlist(product.id)}
                  className={cn(
                    "h-11 rounded-sm border-border bg-transparent px-4 font-display text-xs font-medium shadow-none hover:bg-stone-wash",
                    isSaved ? "border-forest text-forest" : "text-ink",
                  )}
                >
                  <Heart
                    className={cn("mr-2 h-4 w-4", isSaved && "fill-forest text-forest")}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? "Saved in wishlist" : "Save to wishlist"}</span>
                </Button>

                {isSaved && (
                  <Link
                    to="/wishlist"
                    className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                  >
                    <span>View wishlist</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <p className="mt-6 border border-border bg-stone-wash/65 p-4 text-xs leading-5 text-muted-foreground">
                {product.cautionNote}
              </p>

              <div className="mt-5">
                <Link
                  to="/shop"
                  className="inline-flex min-h-10 items-center gap-2 font-display text-xs font-medium text-muted-foreground transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to all concept products</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inspectable Ingredients, Usage & Transparency tabs */}
      <ProductInfoTabs product={product} />

      {/* Product-specific FAQs */}
      <ProductFaq product={product} />

      {/* Related concept products */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-products-heading"
          className="section-spacing border-t border-border bg-card"
        >
          <div className="page-container">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker mb-2">Continue exploring</p>
                <h2
                  id="related-products-heading"
                  className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink sm:text-3xl"
                >
                  Companion concept formats.
                </h2>
              </div>

              <Link
                to="/shop"
                className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
              >
                <span>View entire collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  onAddToCart={(item) => addToCart(item, "one-time", 1)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
