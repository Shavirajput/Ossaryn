import { createFileRoute } from "@tanstack/react-router";
import { OssarynHome } from "@/components/ossaryn-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ossaryn | Thoughtful Nutrition & Everyday Wellness" },
      {
        name: "description",
        content:
          "Explore the Ossaryn nutrition and wellness brand concept: clear product information, practical education, and routines shaped around everyday life.",
      },
      { property: "og:title", content: "Ossaryn | Thoughtful Nutrition & Everyday Wellness" },
      {
        property: "og:description",
        content:
          "A portfolio concept for thoughtful nutrition, clear information, and everyday wellness routines.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OssarynHome,
});
