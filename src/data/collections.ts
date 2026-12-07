import dailyEssentialsImage from "@/assets/images/ossaryn_daily_essentials_1796373618932.jpg";
import eveningMineralsImage from "@/assets/images/ossaryn_evening_minerals_1796373618751.jpg";
import plantProteinImage from "@/assets/images/ossaryn_plant_protein_1796373615486.jpg";
import {
  ALL_PRODUCTS,
  type Product,
  type ProductCategoryId,
  type ProductSortOption,
} from "./products";

export type CollectionSlug = "daily-foundations" | "active-living" | "targeted-wellness";

export type CollectionDefinition = {
  slug: CollectionSlug;
  routePath: `/collections/${CollectionSlug}`;
  title: string;
  kicker: string;
  headline: string;
  description: string;
  editorialNote: string;
  routineGuidance: string[];
  heroImageUrl: string;
  heroImageAlt: string;
  includedCategories: ProductCategoryId[];
};

export const COLLECTIONS: CollectionDefinition[] = [
  {
    slug: "daily-foundations",
    routePath: "/collections/daily-foundations",
    title: "Daily Foundations",
    kicker: "Foundational routine collection",
    headline: "Steady morning essentials built for everyday clarity.",
    description:
      "Uncomplicated capsule and daily powder concepts designed to demonstrate how foundational nutrition formats present serving context, ingredient naming, and cautions without crowding the label.",
    editorialNote:
      "Daily foundations focus on repeatable habits—formats meant to complement varied meals rather than replace them.",
    routineGuidance: [
      "Serving sizes and mealtime pairing notes appear immediately beside the product overview.",
      "Plant-derived delivery formats and non-active excipients are named in plain English.",
      "One-time purchase is selected by default, with optional replenishment shown only as a preview.",
    ],
    heroImageUrl: dailyEssentialsImage,
    heroImageAlt:
      "Unbranded matte forest-green glass jar with warm ivory label resting on pale travertine stone.",
    includedCategories: ["foundations"],
  },
  {
    slug: "active-living",
    routePath: "/collections/active-living",
    title: "Active Living",
    kicker: "Movement & portable collection",
    headline: "Adaptable powders and sachets for days in motion.",
    description:
      "Countertop canisters and pre-portioned single-serve concepts illustrating transparent scoop measurements, water mixing ratios, and legible travel packaging.",
    editorialNote:
      "Built for real commutes, workouts, and busy afternoons—without exaggerated athletic slogans or proprietary blends.",
    routineGuidance: [
      "Scoop guidance pairs gram weights with everyday household measures for repeatability.",
      "Single-serve sachets are modeled to carry complete mixing and caution text on every packet.",
      "Facility allergen and cross-contact disclosures sit directly beside ingredient outlines.",
    ],
    heroImageUrl: plantProteinImage,
    heroImageAlt:
      "Unbranded sculptural matte ivory powder canister with forest-green lid on pale limestone.",
    includedCategories: ["active"],
  },
  {
    slug: "targeted-wellness",
    routePath: "/collections/targeted-wellness",
    title: "Targeted Wellness",
    kicker: "Evening & hydration collection",
    headline: "Focused formats for evening wind-down and calibrated hydration.",
    description:
      "Specialized evening capsule and calibrated liquid dropper concepts showing how timing guidance, dilution ratios, and grounded non-clinical language stay clear.",
    editorialNote:
      "Targeted formats merit extra clarity: explicit dilution instructions, honest boundaries, and clear reminders to consult a healthcare professional when needed.",
    routineGuidance: [
      "Concentrated liquid concepts highlight exact dilution ratios above the fold.",
      "Evening routine concepts keep language measured and never imply treatment of sleep disorders.",
      "UV-filtering dark glass vessels protect light-sensitive concept formats with calm visual restraint.",
    ],
    heroImageUrl: eveningMineralsImage,
    heroImageAlt:
      "Unbranded smoked olive-amber glass apothecary bottle with ivory paper label on sandstone.",
    includedCategories: ["evening", "hydration"],
  },
];

export function getCollectionBySlug(slug: CollectionSlug): CollectionDefinition {
  return COLLECTIONS.find((collection) => collection.slug === slug) ?? COLLECTIONS[0];
}

export function getCollectionProducts(
  collection: CollectionDefinition,
  sortBy: ProductSortOption = "relevance",
): Product[] {
  const included = new Set(collection.includedCategories);
  const filtered = ALL_PRODUCTS.filter((product) => included.has(product.category));
  const sorted = [...filtered];
  if (sortBy === "price-asc") {
    sorted.sort((a, b) => a.price - b.price || a.relevanceRank - b.relevanceRank);
  } else if (sortBy === "price-desc") {
    sorted.sort((a, b) => b.price - a.price || a.relevanceRank - b.relevanceRank);
  } else {
    sorted.sort((a, b) => a.relevanceRank - b.relevanceRank);
  }
  return sorted;
}

export function getSiblingCollections(currentSlug: CollectionSlug): CollectionDefinition[] {
  return COLLECTIONS.filter((collection) => collection.slug !== currentSlug);
}
