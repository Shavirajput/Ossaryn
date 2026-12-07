import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/ossaryn/contact-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Ossaryn | Support & Concept Studio" },
      {
        name: "description",
        content:
          "Reach the Ossaryn concept studio, review support hours, or test the accessible customer inquiry form.",
      },
    ],
  }),
  component: ContactRouteComponent,
});

function ContactRouteComponent() {
  return (
    <StorefrontShell>
      <ContactPage />
    </StorefrontShell>
  );
}
