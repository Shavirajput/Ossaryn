import { createFileRoute } from "@tanstack/react-router";

import { RegisterPage } from "@/components/ossaryn/register-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create Account | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Create an illustrative Ossaryn concept account with accessible form validation and password requirement feedback.",
      },
    ],
  }),
  component: RegisterRouteComponent,
});

function RegisterRouteComponent() {
  return (
    <StorefrontShell>
      <RegisterPage />
    </StorefrontShell>
  );
}
