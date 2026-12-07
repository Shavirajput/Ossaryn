import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/ossaryn/collection-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { getCollectionBySlug } from "@/data/collections";

const collection = getCollectionBySlug("daily-foundations");

export const Route = createFileRoute("/collections/daily-foundations")({
  head: () => ({
    meta: [
      { title: "Daily Foundations Collection | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content: collection.description,
      },
    ],
  }),
  component: DailyFoundationsRouteComponent,
});

function DailyFoundationsRouteComponent() {
  return (
    <StorefrontShell>
      <CollectionPage collection={collection} />
    </StorefrontShell>
  );
}
