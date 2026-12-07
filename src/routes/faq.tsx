import { createFileRoute } from "@tanstack/react-router";

import { FaqPage } from "@/components/ossaryn/faq-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Plain-language answers covering Ossaryn's concept scope, product labelling, shopping bag, wishlist, and account privacy.",
      },
    ],
  }),
  component: FaqRouteComponent,
});

function FaqRouteComponent() {
  return (
    <StorefrontShell>
      <FaqPage />
    </StorefrontShell>
  );
}
