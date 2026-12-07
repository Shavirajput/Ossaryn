import { createFileRoute } from "@tanstack/react-router";

import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { WishlistPage } from "@/components/ossaryn/wishlist-page";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Saved Wishlist | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "View and manage your saved Ossaryn concept products and move items directly into your shopping bag.",
      },
    ],
  }),
  component: WishlistRouteComponent,
});

function WishlistRouteComponent() {
  return (
    <StorefrontShell>
      <WishlistPage />
    </StorefrontShell>
  );
}
