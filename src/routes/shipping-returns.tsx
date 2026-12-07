import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/ossaryn/policy-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { POLICY_DOCUMENTS } from "@/data/policies";

export const Route = createFileRoute("/shipping-returns")({
  head: () => ({
    meta: [
      { title: "Shipping & Returns | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Explore Ossaryn's proposed Canadian delivery expectations, optional replenishment controls, and unopened return model.",
      },
    ],
  }),
  component: ShippingReturnsRouteComponent,
});

function ShippingReturnsRouteComponent() {
  return (
    <StorefrontShell>
      <PolicyPage policy={POLICY_DOCUMENTS["shipping-returns"]} />
    </StorefrontShell>
  );
}
