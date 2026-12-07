import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  formatPrice,
  type CategoryId,
  type Product,
} from "@/data/ossaryn";
import { cn } from "@/lib/utils";
import { MediaFrame } from "./media-frame";

type FeaturedProductsProps = {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
};

export function FeaturedProducts({
  activeCategory,
  onSelectCategory,
  onInspectProduct,
  onAddToCart,
}: FeaturedProductsProps) {
  const visibleProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="section-spacing border-y border-border bg-card"
    >
      <div className="page-container">
        <div className="mb-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="section-kicker mb-3">Featured concept assortment</p>
            <h2
              id="featured-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
            >
              A focused first collection.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-muted-foreground lg:text-right">
            All product names, vessels, and sample CAD prices are illustrative portfolio examples.
            Nothing on this site is available for purchase.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter concept products by routine category"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-border pb-4"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isSelected = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(filter.id)}
                className={cn(
                  "min-h-10 rounded-sm px-4 py-2 font-display text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-transparent text-muted-foreground hover:bg-stone-wash hover:text-ink",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div
          className={cn(
            "grid gap-x-6 gap-y-12 sm:grid-cols-2",
            visibleProducts.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group flex min-w-0 flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onInspectProduct(product)}
                aria-label={`Inspect illustrative label and details for ${product.name}`}
                className="block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <MediaFrame
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  aspectClassName="aspect-[4/3]"
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                />
              </button>

              <div className="flex flex-1 flex-col pt-4">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="text-earth">{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{product.format}</span>
                </p>

                <div className="mt-2 flex items-baseline justify-between gap-3 border-b border-border pb-3.5">
                  <h3 className="truncate font-display text-lg font-semibold text-ink">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="text-left transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                    >
                      {product.name}
                    </button>
                  </h3>
                  <p className="shrink-0 font-display text-sm font-semibold tabular-nums text-ink">
                    {formatPrice(product.price)}{" "}
                    <span className="font-sans text-xs font-normal text-muted-foreground">CAD</span>
                  </p>
                </div>

                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                  {product.shortDescription}
                </p>

                <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <Button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="h-11 justify-between rounded-sm px-4 font-display text-xs font-medium tracking-wide shadow-none whitespace-nowrap"
                  >
                    <span>Add to bag</span>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onInspectProduct(product)}
                    className="h-11 rounded-sm border-border bg-transparent px-3.5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash hover:text-ink whitespace-nowrap"
                  >
                    Details
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted-foreground">
            Illustrative sample pricing shown in Canadian dollars. No product formulas, nutritional
            panels, or regulatory approvals are represented.
          </p>
          <Link
            to="/shop"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink whitespace-nowrap focus-visible:outline-none focus-visible:underline"
          >
            <span>Browse full collection</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
