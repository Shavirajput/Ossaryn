import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { formatPrice, type Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { MediaFrame } from "./media-frame";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
  onInspectProduct?: (product: Product) => void;
  showServingSummary?: boolean;
  enableWishlist?: boolean;
};

export function ProductCard({
  product,
  onAddToCart,
  onInspectProduct,
  showServingSummary = false,
  enableWishlist = !onInspectProduct,
}: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useAuth();
  const saved = isInWishlist(product.id);

  return (
    <article className="group flex min-w-0 flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative">
        {onInspectProduct ? (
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
        ) : (
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            aria-label={`View full concept product details for ${product.name}`}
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
        )}

        {enableWishlist && (
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={saved}
            aria-label={
              saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
            className={cn(
              "absolute right-2.5 top-2.5 inline-flex h-10 w-10 items-center justify-center border bg-ivory/95 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              saved
                ? "border-forest text-forest"
                : "border-border text-ink/75 hover:border-forest hover:text-forest",
            )}
          >
            <Heart
              className={cn("h-4 w-4", saved && "fill-forest text-forest")}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="text-earth">{product.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.format}</span>
        </p>

        <div className="mt-2 flex items-baseline justify-between gap-3 border-b border-border pb-3.5">
          <h3 className="truncate font-display text-lg font-semibold text-ink">
            {onInspectProduct ? (
              <button
                type="button"
                onClick={() => onInspectProduct(product)}
                className="text-left transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
              >
                {product.name}
              </button>
            ) : (
              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
              >
                {product.name}
              </Link>
            )}
          </h3>
          <p className="shrink-0 font-display text-sm font-semibold tabular-nums text-ink">
            {formatPrice(product.price)}{" "}
            <span className="font-sans text-xs font-normal text-muted-foreground">CAD</span>
          </p>
        </div>

        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
          {product.shortDescription}
        </p>

        {showServingSummary && (
          <p className="mt-2.5 text-xs text-muted-foreground/90">{product.servingSummary}</p>
        )}

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <Button
            type="button"
            onClick={() => onAddToCart(product)}
            className="h-11 justify-between rounded-sm px-4 font-display text-xs font-medium tracking-wide shadow-none whitespace-nowrap"
          >
            <span>Add to bag</span>
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </Button>

          {onInspectProduct ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => onInspectProduct(product)}
              className="h-11 rounded-sm border-border bg-transparent px-3.5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash hover:text-ink whitespace-nowrap"
            >
              Details
            </Button>
          ) : (
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-sm border-border bg-transparent px-3.5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash hover:text-ink whitespace-nowrap"
            >
              <Link to="/products/$slug" params={{ slug: product.slug }}>
                <span>View</span>
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
