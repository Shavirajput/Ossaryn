import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useStorefront } from "@/context/storefront-context";
import {
  ALL_PRODUCTS,
  SHOP_CATEGORY_FILTERS,
  SHOP_SORT_OPTIONS,
  filterAndSortProducts,
  type CategoryId,
  type ProductSortOption,
} from "@/data/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

type ShopPageProps = {
  category?: CategoryId;
  sortBy?: ProductSortOption;
  onCategoryChange?: (category: CategoryId) => void;
  onSortChange?: (sortBy: ProductSortOption) => void;
};

export function ShopPage({
  category: controlledCategory,
  sortBy: controlledSortBy,
  onCategoryChange,
  onSortChange,
}: ShopPageProps) {
  const { addToCart } = useStorefront();
  const [internalCategory, setInternalCategory] = useState<CategoryId>("all");
  const [internalSort, setInternalSort] = useState<ProductSortOption>("relevance");

  const activeCategory = controlledCategory ?? internalCategory;
  const activeSort = controlledSortBy ?? internalSort;

  const handleSelectCategory = (nextCategory: CategoryId) => {
    if (onCategoryChange) {
      onCategoryChange(nextCategory);
    } else {
      setInternalCategory(nextCategory);
    }
  };

  const handleSelectSort = (nextSort: ProductSortOption) => {
    if (onSortChange) {
      onSortChange(nextSort);
    } else {
      setInternalSort(nextSort);
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: ALL_PRODUCTS.length,
      foundations: 0,
      active: 0,
      evening: 0,
      hydration: 0,
    };
    for (const product of ALL_PRODUCTS) {
      counts[product.category] += 1;
    }
    return counts;
  }, []);

  const visibleProducts = useMemo(
    () => filterAndSortProducts(ALL_PRODUCTS, activeCategory, activeSort),
    [activeCategory, activeSort],
  );

  const activeCategoryLabel =
    SHOP_CATEGORY_FILTERS.find((item) => item.id === activeCategory)?.label ?? "All products";

  return (
    <div className="bg-background">
      {/* Editorial collection header */}
      <section aria-labelledby="shop-page-heading" className="border-b border-border bg-ivory">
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
              Shop
            </span>
          </nav>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
            <div>
              <p className="section-kicker mb-3">Illustrative concept catalog</p>
              <h1
                id="shop-page-heading"
                className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
              >
                Everyday nutrition concepts, organized with restraint.
              </h1>
            </div>

            <p className="max-w-md text-sm leading-6 tracking-[0.008em] text-muted-foreground lg:justify-self-end lg:text-right">
              Every vessel, ingredient outline, and sample CAD price is illustrative only. No
              clinical claims, certifications, or live transactions are represented.
            </p>
          </div>
        </div>
      </section>

      {/* Filter bar + product collection grid */}
      <section
        aria-label="Product catalog controls and results"
        className="section-spacing bg-card"
      >
        <div className="page-container">
          <div className="mb-10 flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
            <nav
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-2"
            >
              {SHOP_CATEGORY_FILTERS.map((filter) => {
                const isSelected = activeCategory === filter.id;
                const count = categoryCounts[filter.id];
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectCategory(filter.id)}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-2 rounded-sm px-4 py-2 font-display text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-transparent text-muted-foreground hover:bg-stone-wash hover:text-ink",
                    )}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={cn(
                        "font-sans text-[11px] tabular-nums",
                        isSelected ? "text-primary-foreground/75" : "text-muted-foreground/80",
                      )}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start lg:justify-end">
              <p
                className="text-xs text-muted-foreground tabular-nums"
                aria-live="polite"
                aria-atomic="true"
              >
                Showing <span className="font-medium text-ink">{visibleProducts.length}</span>{" "}
                {visibleProducts.length === 1 ? "concept" : "concepts"} in {activeCategoryLabel}
              </p>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="shop-sort-select"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground whitespace-nowrap"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-earth" aria-hidden="true" />
                  <span>Sort by</span>
                </label>
                <select
                  id="shop-sort-select"
                  value={activeSort}
                  onChange={(event) => handleSelectSort(event.target.value as ProductSortOption)}
                  className="h-10 rounded-sm border border-border bg-background px-3 pr-8 font-display text-xs font-medium text-ink transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {SHOP_SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="border border-border bg-background px-6 py-14 text-center">
              <p className="font-display text-lg font-semibold text-ink">
                No concept items match this selection.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Reset your category filter to view all illustrative Ossaryn concepts.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  handleSelectCategory("all");
                  handleSelectSort("relevance");
                }}
                className="mt-5 h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
              >
                Show all concepts
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(item) => addToCart(item, "one-time", 1)}
                  showServingSummary
                />
              ))}
            </div>
          )}

          <div className="mt-14 grid gap-6 border-t border-border pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <p className="font-display text-sm font-semibold text-ink">
                Transparent portfolio catalog standards
              </p>
              <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted-foreground">
                Each product page opens a full inspectable template covering illustrative
                ingredients, allergen visibility, usage directions, cautions, and proposed quality
                documentation—without invented lab seals or regulatory claims.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
              >
                <span>Read transparency standards</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-muted-foreground transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
              >
                <span>Storefront FAQ</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
