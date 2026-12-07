import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/ossaryn/collection-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { getCollectionBySlug } from "@/data/collections";

const collection = getCollectionBySlug("active-living");

export const Route = createFileRoute("/collections/active-living")({
  head: () => ({
    meta: [
      { title: "Active Living Collection | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content: collection.description,
      },
    ],
  }),
  component: ActiveLivingRouteComponent,
});

function ActiveLivingRouteComponent() {
  return (
    <StorefrontShell>
      <CollectionPage collection={collection} />
    </StorefrontShell>
  );
}
