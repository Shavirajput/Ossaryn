import { createFileRoute } from "@tanstack/react-router";

import { ForgotPasswordPage } from "@/components/ossaryn/forgot-password-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Password Recovery | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Preview Ossaryn's customer password recovery confirmation and new password interface.",
      },
    ],
  }),
  component: ForgotPasswordRouteComponent,
});

function ForgotPasswordRouteComponent() {
  return (
    <StorefrontShell>
      <ForgotPasswordPage />
    </StorefrontShell>
  );
}
