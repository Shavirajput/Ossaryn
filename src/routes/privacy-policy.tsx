import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/ossaryn/policy-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { POLICY_DOCUMENTS } from "@/data/policies";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "How the Ossaryn concept storefront handles local browser storage and outlines privacy principles for a live wellness store.",
      },
    ],
  }),
  component: PrivacyPolicyRouteComponent,
});

function PrivacyPolicyRouteComponent() {
  return (
    <StorefrontShell>
      <PolicyPage policy={POLICY_DOCUMENTS["privacy-policy"]} />
    </StorefrontShell>
  );
}
