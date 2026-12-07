import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, SlidersHorizontal } from "lucide-react";

import { useStorefront } from "@/context/storefront-context";
import {
  getCollectionProducts,
  getSiblingCollections,
  type CollectionDefinition,
} from "@/data/collections";
import { SHOP_SORT_OPTIONS, type ProductSortOption } from "@/data/products";
import { MediaFrame } from "./media-frame";
import { ProductCard } from "./product-card";

type CollectionPageProps = {
  collection: CollectionDefinition;
};

export function CollectionPage({ collection }: CollectionPageProps) {
  const { addToCart } = useStorefront();
  const [sortBy, setSortBy] = useState<ProductSortOption>("relevance");

  const products = useMemo(() => getCollectionProducts(collection, sortBy), [collection, sortBy]);
  const siblings = getSiblingCollections(collection.slug);

  return (
    <div className="bg-background">
      {/* Collection editorial header */}
      <section aria-labelledby="collection-heading" className="border-b border-border bg-ivory">
        <div className="page-container py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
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
            <span className="text-ink" aria-current="page">
              {collection.title}
            </span>
          </nav>

          <div className="grid items-stretch gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="flex flex-col justify-between">
              <div>
                <p className="section-kicker mb-3">{collection.kicker}</p>
                <h1
                  id="collection-heading"
                  className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
                >
                  {collection.headline}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                  {collection.description}
                </p>
              </div>

              <p className="mt-8 border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
                {collection.editorialNote}
              </p>
            </div>

            <div className="overflow-hidden border border-border bg-stone-wash">
              <MediaFrame
                src={collection.heroImageUrl}
                alt={collection.heroImageAlt}
                fallbackTitle={collection.title}
                aspectClassName="aspect-[4/3] lg:h-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collection products & sort toolbar */}
      <section aria-label={`${collection.title} products`} className="section-spacing bg-card">
        <div className="page-container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <p className="text-xs text-muted-foreground tabular-nums">
              Showing <span className="font-medium text-ink">{products.length}</span> illustrative{" "}
              {products.length === 1 ? "concept" : "concepts"} in {collection.title}
            </p>

            <div className="flex items-center gap-2">
              <label
                htmlFor="collection-sort"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-earth" aria-hidden="true" />
                <span>Sort by</span>
              </label>
              <select
                id="collection-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
                className="h-10 rounded-sm border border-border bg-background px-3 pr-8 font-display text-xs font-medium text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {SHOP_SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(item) => addToCart(item, "one-time", 1)}
                showServingSummary
              />
            ))}
          </div>
        </div>
      </section>

      {/* Routine notes & sibling collection discovery */}
      <section className="section-spacing border-t border-border bg-background">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="border border-border bg-card p-6 sm:p-8">
              <p className="section-kicker mb-2">Collection standards</p>
              <h2 className="font-display text-2xl font-semibold text-ink">
                How {collection.title} concepts are documented.
              </h2>
              <ul className="mt-5 space-y-3 border-t border-border pt-5">
                {collection.routineGuidance.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="section-kicker">Explore other collections</p>
              <div className="grid gap-4">
                {siblings.map((sibling) => (
                  <Link
                    key={sibling.slug}
                    to={sibling.routePath}
                    className="group flex items-start justify-between gap-4 border border-border bg-card p-5 transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <div>
                      <p className="text-xs text-earth">{sibling.kicker}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-ink group-hover:text-forest">
                        {sibling.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {sibling.editorialNote}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-forest"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink"
                >
                  <span>View complete Shop catalog</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
