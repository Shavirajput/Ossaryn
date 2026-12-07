import { createFileRoute } from "@tanstack/react-router";

import { LearnPage } from "@/components/ossaryn/learn-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Education Hub & Journal | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Read plain-language guides on label literacy, everyday wellness consistency, excipients, and respectful replenishment.",
      },
    ],
  }),
  component: LearnRouteComponent,
});

function LearnRouteComponent() {
  return (
    <StorefrontShell>
      <LearnPage />
    </StorefrontShell>
  );
}
