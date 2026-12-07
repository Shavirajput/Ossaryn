import { createFileRoute } from "@tanstack/react-router";

import { LoginPage } from "@/components/ossaryn/login-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Sign in to your Ossaryn concept customer account to view saved wishlist items, addresses, and illustrative order records.",
      },
    ],
  }),
  component: LoginRouteComponent,
});

function LoginRouteComponent() {
  return (
    <StorefrontShell>
      <LoginPage />
    </StorefrontShell>
  );
}
