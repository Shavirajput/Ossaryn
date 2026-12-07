import { createFileRoute } from "@tanstack/react-router";

import { ShopPage } from "@/components/ossaryn/shop-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import {
  isValidCategoryId,
  isValidSortOption,
  type CategoryId,
  type ProductSortOption,
} from "@/data/products";

type ShopSearch = {
  category?: CategoryId;
  sort?: ProductSortOption;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const next: ShopSearch = {};
    if (isValidCategoryId(search.category) && search.category !== "all") {
      next.category = search.category;
    }
    if (isValidSortOption(search.sort) && search.sort !== "relevance") {
      next.sort = search.sort;
    }
    return next;
  },
  head: () => ({
    meta: [
      { title: "Shop Concept Collection | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Browse Ossaryn's illustrative nutrition and wellness concept collection across daily foundations, active living, evening routines, and hydration drops.",
      },
      { property: "og:title", content: "Shop Concept Collection | Ossaryn" },
      {
        property: "og:description",
        content:
          "Explore transparent illustrative product concepts with filterable categories, clear pricing, and inspectable label templates.",
      },
    ],
  }),
  component: ShopRouteComponent,
});

function ShopRouteComponent() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const category: CategoryId = search.category ?? "all";
  const sortBy: ProductSortOption = search.sort ?? "relevance";

  const handleCategoryChange = (nextCategory: CategoryId) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        category: nextCategory === "all" ? undefined : nextCategory,
      }),
      replace: false,
    });
  };

  const handleSortChange = (nextSort: ProductSortOption) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        sort: nextSort === "relevance" ? undefined : nextSort,
      }),
      replace: false,
    });
  };

  return (
    <StorefrontShell>
      <ShopPage
        category={category}
        sortBy={sortBy}
        onCategoryChange={handleCategoryChange}
        onSortChange={handleSortChange}
      />
    </StorefrontShell>
  );
}
