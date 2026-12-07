import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ProductDetailPage } from "@/components/ossaryn/product-detail-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { Button } from "@/components/ui/button";
import { getProductBySlug } from "@/data/products";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) {
      return {
        meta: [
          { title: "Product Not Found | Ossaryn Nutrition & Wellness" },
          {
            name: "description",
            content:
              "The requested illustrative product concept could not be found in the Ossaryn catalog.",
          },
        ],
      };
    }

    return {
      meta: [
        { title: `${product.name} | Ossaryn Nutrition & Wellness` },
        {
          name: "description",
          content: product.shortDescription,
        },
        { property: "og:title", content: `${product.name} | Ossaryn` },
        { property: "og:description", content: product.shortDescription },
      ],
    };
  },
  component: ProductRouteComponent,
});

function ProductRouteComponent() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <StorefrontShell>
        <section className="section-spacing bg-background">
          <div className="page-container max-w-2xl py-10 text-center">
            <p className="section-kicker mb-3">Catalog notice</p>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl">
              Concept product not found.
            </h1>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              The item &ldquo;{slug}&rdquo; is not part of the current illustrative Ossaryn
              collection. Return to the Shop page to explore all available concept formats.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                className="h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none"
              >
                <Link to="/shop">
                  <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  <span>Browse Shop collection</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
              >
                <Link to="/">Return to homepage</Link>
              </Button>
            </div>
          </div>
        </section>
      </StorefrontShell>
    );
  }

  return (
    <StorefrontShell>
      <ProductDetailPage product={product} />
    </StorefrontShell>
  );
}
