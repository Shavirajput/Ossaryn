import dailyEssentialsImage from "@/assets/images/ossaryn_daily_essentials_1796373618932.jpg";
import editorialHeroImage from "@/assets/images/ossaryn_editorial_hero_1796373613657.jpg";
import eveningMineralsImage from "@/assets/images/ossaryn_evening_minerals_1796373618751.jpg";
import journalEditorialImage from "@/assets/images/ossaryn_journal_editorial_1796373617342.jpg";
import plantProteinImage from "@/assets/images/ossaryn_plant_protein_1796373615486.jpg";
import singleServeMixImage from "@/assets/images/ossaryn_single_serve_mix_1796373617950.jpg";

export type CategoryId = "all" | "foundations" | "active" | "evening";

export type ReplenishmentCadence = "one-time" | "30-days" | "45-days" | "60-days";

export type Product = {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  categoryLabel: string;
  format: string;
  servingSummary: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
  conceptFocus: string;
  labelOutline: string[];
  cautionNote: string;
};

export type CartLine = {
  product: Product;
  quantity: number;
  cadence: ReplenishmentCadence;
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

export type JournalArticle = {
  id: string;
  kicker: string;
  title: string;
  readTime: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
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
  { label: "Shop", href: "#featured" },
  { label: "Learn", href: "#learn" },
  { label: "About", href: "#about" },
  { label: "Help", href: "#faq" },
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

export const PRODUCTS: Product[] = [
  {
    id: "daily-essentials",
    name: "Daily Essentials",
    category: "foundations",
    categoryLabel: "Daily foundations",
    format: "Capsule concept",
    servingSummary: "60 illustrative capsules · 30-day format",
    price: 32,
    imageUrl: dailyEssentialsImage,
    imageAlt:
      "Unbranded matte forest-green apothecary glass jar with warm ivory paper label on pale travertine stone.",
    shortDescription:
      "An illustrative foundational capsule concept designed to demonstrate how serving context and cautions appear cleanly.",
    conceptFocus: "Routine baseline example",
    labelOutline: [
      "Intended everyday context stated in plain language at the top of the label",
      "Serving size, timing notes, and full ingredient naming without proprietary blends",
      "Clear storage directions, lot reference placeholder, and general caution statements",
    ],
    cautionNote:
      "Illustrative concept only. No real formula, nutrient amounts, or health claims are represented.",
  },
  {
    id: "plant-protein",
    name: "Plant Protein",
    category: "active",
    categoryLabel: "Active living",
    format: "Powder concept",
    servingSummary: "750 g illustrative canister · 25 servings",
    price: 38,
    imageUrl: plantProteinImage,
    imageAlt:
      "Unbranded sculptural matte ivory cylindrical powder canister with forest-green lid on pale limestone.",
    shortDescription:
      "A refill-minded powder canister concept illustrating transparent macronutrient layout, mixing guidance, and allergen visibility.",
    conceptFocus: "Everyday movement example",
    labelOutline: [
      "Full plant-source naming with clear allergen and cross-contact disclosures",
      "Scoop measurement shown in both grams and household volume for consistency",
      "Unflavoured and lightly flavoured preparation notes without exaggerated promises",
    ],
    cautionNote:
      "Illustrative concept only. Packaging, weight, and sample pricing are fictional portfolio examples.",
  },
  {
    id: "single-serve-mix",
    name: "Single-Serve Mix",
    category: "active",
    categoryLabel: "Active living",
    format: "Sachet concept",
    servingSummary: "20 illustrative sachets · Travel format",
    price: 24,
    imageUrl: singleServeMixImage,
    imageAlt:
      "Three unbranded matte earth-stone single-serve sachets stacked beside a clear fluted glass of water on travertine stone.",
    shortDescription:
      "Pre-portioned hydration and botanical mix sachets illustrating portable formatting with readable tear-and-mix instructions.",
    conceptFocus: "Portable routine example",
    labelOutline: [
      "Individual sachet printing planned for full legibility away from the outer carton",
      "Recommended water ratio and mixing steps stated concisely on every packet",
      "Packaging material and local recycling guidance documented transparently",
    ],
    cautionNote:
      "Illustrative concept only. No real product ingredients, electrolyte profile, or approvals exist.",
  },
  {
    id: "evening-mineral-blend",
    name: "Evening Mineral Blend",
    category: "evening",
    categoryLabel: "Evening routines",
    format: "Botanical capsule concept",
    servingSummary: "60 illustrative capsules · Evening format",
    price: 34,
    imageUrl: eveningMineralsImage,
    imageAlt:
      "Unbranded smoked olive-amber glass apothecary bottle with ivory paper label on a warm sandstone block.",
    shortDescription:
      "An evening routine vessel concept showing how timing guidance, sensitivity cautions, and non-clinical language stay grounded.",
    conceptFocus: "Evening wind-down example",
    labelOutline: [
      "Clear evening timing context without implying treatment or clinical sleep outcomes",
      "Explicit note encouraging consultation with a qualified healthcare professional when needed",
      "Complete excipient and capsule-shell transparency listed alongside primary materials",
    ],
    cautionNote:
      "Illustrative concept only. Not medical advice and not a real or regulated health product.",
  },
];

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

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "reading-a-label",
    kicker: "Label literacy",
    title: "A better starting point for reading a nutrition label.",
    readTime: "4 min read",
    excerpt:
      "Serving size, ingredient forms, directions, and cautions should be easy to scan without needing a background in formulation. Our journal concept starts with the practical fundamentals.",
    sections: [
      {
        heading: "Begin with serving context, not headlines",
        body: "Front-of-pack phrasing is designed to summarize, while the nutrition panel explains reality. Checking whether a listed amount refers to one capsule, two scoops, or an entire sachet immediately clarifies how a product fits into a real day.",
      },
      {
        heading: "Look for full naming over proprietary blends",
        body: "When ingredients are grouped inside a single combined weight, it becomes difficult to understand what you are actually taking or to discuss it with a healthcare professional. Individual naming and clear quantities make everyday comparisons straightforward.",
      },
      {
        heading: "Read directions and cautions alongside ingredients",
        body: "Storage notes, allergen disclosures, and guidance on taking a product with food are practical details—not fine print. In a live Ossaryn store, these notes would sit directly beside the primary product description.",
      },
    ],
  },
  {
    id: "building-steady-routines",
    kicker: "Everyday habits",
    title: "Why smaller, repeatable routines outlast ambitious stacks.",
    readTime: "3 min read",
    excerpt:
      "Complexity often turns simple wellness intentions into cupboard clutter. Focusing on one or two well-understood staples makes consistency far easier to maintain.",
    sections: [
      {
        heading: "Friction decides consistency",
        body: "A routine that requires five jars and three timers rarely survives a busy week. Matching format to real habits—whether a glass of water at breakfast or a single sachet in a work bag—matters more than chasing an elaborate regimen.",
      },
      {
        heading: "Start from food and sleep fundamentals",
        body: "Nutrition products are meant to complement everyday meals, movement, and rest—never replace them. Honest wellness education treats supplementation as optional and secondary to daily basics.",
      },
    ],
  },
  {
    id: "understanding-replenishment",
    kicker: "Thoughtful purchasing",
    title: "How optional replenishment should work in a respectful store.",
    readTime: "3 min read",
    excerpt:
      "Recurring delivery can be convenient when a customer asks for it—and frustrating when it is forced. Clear cadence controls and reminder notices keep customers in charge.",
    sections: [
      {
        heading: "One-time purchase as the default",
        body: "Customers should never have to untick a hidden box to avoid a recurring charge. In the Ossaryn concept, every product defaults to a single purchase, with optional replenishment clearly separated.",
      },
      {
        heading: "Plain-language cadence controls",
        body: "If replenishment were offered in a live store, skipping a shipment, shifting dates, or cancelling should take the same number of clicks as signing up—with advance notice before every renewal.",
      },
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

export function formatPrice(amount: number): string {
  return `$${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function formatCadenceLabel(cadence: ReplenishmentCadence): string {
  switch (cadence) {
    case "30-days":
      return "Optional replenishment · Every 30 days (preview)";
    case "45-days":
      return "Optional replenishment · Every 45 days (preview)";
    case "60-days":
      return "Optional replenishment · Every 60 days (preview)";
    default:
      return "One-time sample";
  }
}
