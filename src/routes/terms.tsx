import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/ossaryn/policy-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { POLICY_DOCUMENTS } from "@/data/policies";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Illustrative storefront boundaries, non-commercial portfolio scope, and educational disclaimers for Ossaryn.",
      },
    ],
  }),
  component: TermsRouteComponent,
});

function TermsRouteComponent() {
  return (
    <StorefrontShell>
      <PolicyPage policy={POLICY_DOCUMENTS.terms} />
    </StorefrontShell>
  );
}
