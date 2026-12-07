import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Heart, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useStorefront } from "@/context/storefront-context";
import { formatPrice } from "@/data/products";
import { MediaFrame } from "./media-frame";

export function WishlistGrid() {
  const { wishlistProducts, removeFromWishlist } = useAuth();
  const { addToCart } = useStorefront();

  if (wishlistProducts.length === 0) {
    return (
      <div className="border border-border bg-card px-6 py-14 text-center">
        <Heart className="mx-auto h-7 w-7 text-sage" aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">No saved concepts yet.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          Save any illustrative item from the Shop collection or a product detail page to compare
          formats and add them to your concept bag whenever you are ready.
        </p>
        <Button
          asChild
          className="mt-6 h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none"
        >
          <Link to="/shop">
            <span>Explore Shop collection</span>
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
      {wishlistProducts.map((product) => (
        <article
          key={product.id}
          className="group flex min-w-0 flex-col border border-border bg-card p-5"
        >
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            aria-label={`View full details for ${product.name}`}
            className="block w-full overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <MediaFrame
              src={product.imageUrl}
              alt={product.imageAlt}
              fallbackTitle={product.name}
              aspectClassName="aspect-[4/3]"
              imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.025]"
            />
          </Link>

          <div className="flex flex-1 flex-col pt-4">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="text-earth">{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{product.format}</span>
            </p>

            <div className="mt-2 flex items-baseline justify-between gap-3 border-b border-border pb-3">
              <h3 className="truncate font-display text-lg font-semibold text-ink">
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                >
                  {product.name}
                </Link>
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
                onClick={() => addToCart(product, "one-time", 1)}
                className="h-11 justify-between rounded-sm px-4 font-display text-xs font-medium shadow-none whitespace-nowrap"
              >
                <span>Add to bag</span>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-11 rounded-sm border-border bg-transparent px-3 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
              >
                <Link to="/products/$slug" params={{ slug: product.slug }}>
                  <span>View</span>
                  <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="mt-3 border-t border-border pt-3">
              <button
                type="button"
                onClick={() => removeFromWishlist(product.id)}
                aria-label={`Remove ${product.name} from wishlist`}
                className="inline-flex min-h-9 items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:underline"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove from wishlist</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
