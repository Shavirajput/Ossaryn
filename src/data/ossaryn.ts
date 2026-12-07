import editorialHeroImage from "@/assets/images/ossaryn_editorial_hero_1796373613657.jpg";
import journalEditorialImage from "@/assets/images/ossaryn_journal_editorial_1796373617342.jpg";
import {
  JOURNAL_ARTICLES,
  getJournalArticleBySlug,
  getRelatedJournalArticles,
  type JournalArticle,
  type JournalTopicId,
} from "./journal";
import {
  ALL_PRODUCTS,
  FEATURED_HOME_PRODUCTS,
  SHOP_CATEGORY_FILTERS,
  SHOP_SORT_OPTIONS,
  filterAndSortProducts,
  formatCadenceLabel,
  formatPrice,
  getProductBySlug,
  getRelatedProducts,
  isValidCategoryId,
  isValidSortOption,
  type CartLine,
  type CategoryId,
  type Product,
  type ProductCategoryId,
  type ProductFaq,
  type ProductGalleryItem,
  type ProductIngredientRow,
  type ProductSortOption,
  type ReplenishmentCadence,
} from "./products";

export {
  ALL_PRODUCTS,
  FEATURED_HOME_PRODUCTS,
  JOURNAL_ARTICLES,
  SHOP_CATEGORY_FILTERS,
  SHOP_SORT_OPTIONS,
  filterAndSortProducts,
  formatCadenceLabel,
  formatPrice,
  getJournalArticleBySlug,
  getProductBySlug,
  getRelatedJournalArticles,
  getRelatedProducts,
  isValidCategoryId,
  isValidSortOption,
};

export type {
  CartLine,
  CategoryId,
  JournalArticle,
  JournalTopicId,
  Product,
  ProductCategoryId,
  ProductFaq,
  ProductGalleryItem,
  ProductIngredientRow,
  ProductSortOption,
  ReplenishmentCadence,
};

export type DiscoveryCategory = {
  id: CategoryId;
  index: string;
  title: string;
  description: string;
  targetSection: "#featured" | "#transparency" | "#replenishment";
  filterCategory?: CategoryId;
};

export type PhilosophyPillar = {
  number: string;
  title: string;
  description: string;
};

export type TransparencyTab = {
  id: string;
  label: string;
  heading: string;
  summary: string;
  items: string[];
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const HERO_MEDIA = {
  imageUrl: editorialHeroImage,
  imageAlt:
    "Unbranded matte forest-green glass jar and warm ivory ceramic vessel arranged on travertine stone alongside fresh eucalyptus and olive leaves.",
  caption: "Illustrative brand photography · Unbranded concept vessels",
};

export const JOURNAL_MEDIA = {
  imageUrl: journalEditorialImage,
  imageAlt:
    "Open linen notebook, stoneware bowl with dried botanicals, and clear water carafe resting on a sunlit travertine table.",
  caption: "Editorial concept still life",
};

export const NAV_LINKS = [
  { label: "Shop", to: "/shop" as const },
  { label: "Learn", to: "/learn" as const },
  { label: "About", to: "/about" as const },
  { label: "Help", to: "/faq" as const },
] as const;

export const HERO_PRINCIPLES = [
  {
    title: "Plain-language product details",
    detail: "Serving context and cautions presented upfront.",
  },
  {
    title: "Practical, measured education",
    detail: "Label literacy without overstated wellness promises.",
  },
  {
    title: "Replenishment, always optional",
    detail: "One-time purchase as the default experience.",
  },
] as const;

export const DISCOVERY_CATEGORIES: DiscoveryCategory[] = [
  {
    id: "foundations",
    index: "01",
    title: "Daily foundations",
    description: "Uncomplicated everyday formats built for a steady morning rhythm.",
    targetSection: "#featured",
    filterCategory: "foundations",
  },
  {
    id: "active",
    index: "02",
    title: "Active living",
    description: "Adaptable powders and single-serve formats for days in motion.",
    targetSection: "#featured",
    filterCategory: "active",
  },
  {
    id: "evening",
    index: "03",
    title: "Evening routines",
    description: "Quiet end-of-day formats structured with clear serving guidance.",
    targetSection: "#featured",
    filterCategory: "evening",
  },
  {
    id: "all",
    index: "04",
    title: "Transparency standards",
    description: "How sourcing, directions, and cautions would be documented.",
    targetSection: "#transparency",
  },
];

export const CATEGORY_FILTERS: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All concept items" },
  { id: "foundations", label: "Daily foundations" },
  { id: "active", label: "Active living" },
  { id: "evening", label: "Evening routines" },
];

export const PRODUCTS: Product[] = FEATURED_HOME_PRODUCTS;

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    number: "01",
    title: "Clarity over hype",
    description:
      "Plain-language product pages that explain format, serving context, and limits before asking for attention.",
  },
  {
    number: "02",
    title: "Evidence-minded restraint",
    description:
      "Communication shaped to respect nutrition science—including what research does not prove.",
  },
  {
    number: "03",
    title: "Everyday consistency",
    description:
      "Calm, repeatable formats meant to fit ordinary schedules rather than demanding perfection.",
  },
  {
    number: "04",
    title: "Useful by design",
    description:
      "Label literacy, transparent standards, and optional replenishment controls built directly into the storefront.",
  },
];

export const TRANSPARENCY_TABS: TransparencyTab[] = [
  {
    id: "label",
    label: "Label architecture",
    heading: "Readable before you add to cart",
    summary:
      "Every live product page would publish the full back-of-pack structure in accessible HTML text—not buried inside low-resolution packaging images.",
    items: [
      "Intended everyday purpose and adult audience stated in plain language",
      "Complete ingredient list including non-active excipients and capsule materials",
      "Serving size, suggested timing, storage conditions, and relevant cautions",
      "Direct allergen and sensitivity notes presented beside the primary overview",
    ],
  },
  {
    id: "quality",
    label: "Quality documentation",
    heading: "Proposed verification workflow",
    summary:
      "Before any real Ossaryn product could be released, every batch would require verifiable documentation aligned with local market rules.",
    items: [
      "Lot-level identity and purity records reviewed prior to commercial release",
      "Supplier origin and manufacturing facility transparency where permitted",
      "Independent documentation retained rather than substituted with vague seal icons",
      "All public wording reviewed for market-specific regulatory compliance before publication",
    ],
  },
  {
    id: "boundaries",
    label: "Honest boundaries",
    heading: "What Ossaryn intentionally avoids",
    summary:
      "Restraint is as important as disclosure. A trustworthy nutrition storefront makes clear what its products are not.",
    items: [
      "No unsubstantiated clinical claims, before-and-after promises, or miracle language",
      "No fabricated star ratings, synthetic testimonials, or countdown urgency banners",
      "No hidden proprietary blends that obscure individual ingredient amounts",
      "No dark-pattern subscriptions pre-selected by default at checkout",
    ],
  },
];

export const REPLENISHMENT_OPTIONS: {
  id: Exclude<ReplenishmentCadence, "one-time">;
  label: string;
  intervalNote: string;
  summary: string;
}[] = [
  {
    id: "30-days",
    label: "Every 30 days",
    intervalNote: "Monthly rhythm",
    summary: "Suited to a single daily vessel used consistently across a full month.",
  },
  {
    id: "45-days",
    label: "Every 45 days",
    intervalNote: "Flexible pace",
    summary: "Leaves breathing room for travel, weekends away, or lighter usage.",
  },
  {
    id: "60-days",
    label: "Every 60 days",
    intervalNote: "Bi-monthly rhythm",
    summary: "Designed for occasional formats or shared cupboard staples.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "order",
    question: "Can I place a real order on this website?",
    answer:
      "No. Ossaryn is a fictional nutrition and wellness brand concept built as a storefront portfolio exercise. Product names, sample CAD pricing, and cart interactions are illustrative only; no payment is processed and no products are shipped.",
  },
  {
    id: "formulas",
    question: "Are these real formulas, certifications, or reviewed health products?",
    answer:
      "No. None of the concept items represent live formulas, verified ingredient panels, third-party certifications, clinical outcomes, or regulatory approvals in any jurisdiction.",
  },
  {
    id: "replenishment",
    question: "Is any subscription or recurring billing active?",
    answer:
      "No. Optional replenishment controls are presented purely to illustrate a respectful customer experience. Nothing recurring is active and no payment details are collected.",
  },
  {
    id: "guidance",
    question: "Where would live product information and cautions come from?",
    answer:
      "Before any real nutrition product could be sold, its formulation, quality documentation, labelling, and permitted statements would need to be substantiated and reviewed against applicable regulatory requirements for each market. Nothing on this site is medical or regulatory advice.",
  },
  {
    id: "newsletter",
    question: "What happens if I test the newsletter form?",
    answer:
      "The form validates your input locally in the browser and displays a confirmation note to demonstrate accessible feedback. No email address is transmitted, stored, or added to a mailing list.",
  },
];
