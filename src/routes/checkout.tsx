import { createFileRoute } from "@tanstack/react-router";

import { CheckoutPage } from "@/components/ossaryn/checkout-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Complete a multi-step demo checkout preview on Ossaryn with shipping, delivery options, review, and local order confirmation. No real payment is processed.",
      },
    ],
  }),
  component: CheckoutRouteComponent,
});

function CheckoutRouteComponent() {
  return (
    <StorefrontShell>
      <CheckoutPage />
    </StorefrontShell>
  );
}
