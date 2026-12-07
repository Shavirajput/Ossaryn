import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/ossaryn/about-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ossaryn | Nutrition & Wellness Philosophy" },
      {
        name: "description",
        content:
          "Discover the Ossaryn nutrition concept—built around plain-language product information, evidence-minded restraint, and transparent everyday routines.",
      },
    ],
  }),
  component: AboutRouteComponent,
});

function AboutRouteComponent() {
  return (
    <StorefrontShell>
      <AboutPage />
    </StorefrontShell>
  );
}
