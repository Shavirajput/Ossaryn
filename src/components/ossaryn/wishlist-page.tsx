import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useStorefront } from "@/context/storefront-context";
import { COLLECTIONS } from "@/data/collections";
import { WishlistGrid } from "./wishlist-grid";

export function WishlistPage() {
  const { wishlistProducts, isAuthenticated } = useAuth();
  const { addToCart } = useStorefront();

  const handleAddAllToBag = () => {
    for (const product of wishlistProducts) {
      addToCart(product, "one-time", 1);
    }
  };

  return (
    <div className="bg-background">
      <section aria-labelledby="wishlist-page-heading" className="border-b border-border bg-ivory">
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
              Wishlist
            </span>
          </nav>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker mb-2">Saved concepts</p>
              <h1
                id="wishlist-page-heading"
                className="font-display text-4xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-5xl"
              >
                Your Wishlist{" "}
                <span className="font-sans text-xl font-normal tabular-nums text-muted-foreground">
                  ({wishlistProducts.length})
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                Keep favourite Ossaryn concept formats together while comparing labels, serving
                guidance, and sample pricing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {wishlistProducts.length > 0 && (
                <Button
                  type="button"
                  onClick={handleAddAllToBag}
                  className="h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none whitespace-nowrap"
                >
                  <ShoppingBag className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add all to bag</span>
                </Button>
              )}
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-sm border-border bg-card px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
              >
                <Link to={isAuthenticated ? "/account" : "/login"}>
                  {isAuthenticated ? "Open account dashboard" : "Sign in to account"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="page-container space-y-16">
          <WishlistGrid />

          <div className="border-t border-border pt-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="section-kicker mb-1">Browse by routine</p>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Explore Ossaryn collections
                </h2>
              </div>
              <Link
                to="/shop"
                className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest hover:text-ink"
              >
                <span>Shop all concepts</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {COLLECTIONS.map((collection) => (
                <Link
                  key={collection.slug}
                  to={collection.routePath}
                  className="group border border-border bg-card p-6 transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <p className="text-xs text-earth">{collection.kicker}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-forest">
                    {collection.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {collection.editorialNote}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
