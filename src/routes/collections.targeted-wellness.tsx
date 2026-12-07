import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/ossaryn/collection-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { getCollectionBySlug } from "@/data/collections";

const collection = getCollectionBySlug("targeted-wellness");

export const Route = createFileRoute("/collections/targeted-wellness")({
  head: () => ({
    meta: [
      { title: "Targeted Wellness Collection | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content: collection.description,
      },
    ],
  }),
  component: TargetedWellnessRouteComponent,
});

function TargetedWellnessRouteComponent() {
  return (
    <StorefrontShell>
      <CollectionPage collection={collection} />
    </StorefrontShell>
  );
}
