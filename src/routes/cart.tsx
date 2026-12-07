import { createFileRoute } from "@tanstack/react-router";

import { CartPage } from "@/components/ossaryn/cart-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Shopping Bag | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Review your selected illustrative Ossaryn concepts, adjust quantities, and inspect live CAD subtotals.",
      },
    ],
  }),
  component: CartRouteComponent,
});

function CartRouteComponent() {
  return (
    <StorefrontShell>
      <CartPage />
    </StorefrontShell>
  );
}
