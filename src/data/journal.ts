import detailCapsulesImage from "@/assets/images/ossaryn_detail_capsules_1796375079194.jpg";
import detailPowderRitualImage from "@/assets/images/ossaryn_detail_powder_ritual_1796375076698.jpg";
import editorialHeroImage from "@/assets/images/ossaryn_editorial_hero_1796373613657.jpg";
import journalEditorialImage from "@/assets/images/ossaryn_journal_editorial_1796373617342.jpg";

export type JournalTopicId =
  "all" | "label-literacy" | "everyday-habits" | "purchasing" | "quality";

export type JournalArticleSection = {
  id: string;
  heading: string;
  body: string;
};

export type JournalArticle = {
  id: string;
  slug: string;
  topicId: Exclude<JournalTopicId, "all">;
  kicker: string;
  title: string;
  readTime: string;
  publishedLabel: string;
  publishedDate: string;
  authorName: string;
  authorRole: string;
  authorNote: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: JournalArticleSection[];
  relatedProductSlugs: string[];
};

export const JOURNAL_TOPICS: { id: JournalTopicId; label: string }[] = [
  { id: "all", label: "All guides" },
  { id: "label-literacy", label: "Label literacy" },
  { id: "everyday-habits", label: "Everyday habits" },
  { id: "purchasing", label: "Thoughtful purchasing" },
  { id: "quality", label: "Sourcing & quality" },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "reading-a-label",
    slug: "reading-a-label",
    topicId: "label-literacy",
    kicker: "Label literacy",
    title: "A better starting point for reading a nutrition label.",
    readTime: "4 min read",
    publishedLabel: "Editorial guide · 01",
    publishedDate: "November 14, 2026",
    authorName: "Ossaryn Editorial Desk",
    authorRole: "Label Literacy & Standards",
    authorNote: "Ossaryn Editorial Studio",
    excerpt:
      "Serving size, ingredient forms, directions, and cautions should be easy to scan without needing a background in formulation. Our journal starts with the practical fundamentals.",
    imageUrl: journalEditorialImage,
    imageAlt:
      "Open linen notebook, stoneware bowl with dried botanicals, and clear water carafe resting on a sunlit travertine table.",
    keyTakeaways: [
      "Check serving size before comparing unit amounts across two different bottles or pouches.",
      "Prefer products that list every active ingredient and individual quantity over grouped proprietary blends.",
      "Read storage conditions, mealtime directions, and cautions alongside the primary ingredient list.",
    ],
    sections: [
      {
        id: "serving-context",
        heading: "Begin with serving context, not front-of-pack headlines",
        body: "Front-of-pack phrasing is designed to summarize, while the nutrition panel explains reality. Checking whether a listed amount refers to one capsule, two scoops, or an entire sachet immediately clarifies how a product fits into a real day—and how long a single vessel will actually last.",
      },
      {
        id: "full-naming-over-blends",
        heading: "Look for full naming over proprietary blends",
        body: "When ingredients are grouped inside a single combined weight, it becomes difficult to understand what you are actually taking or to review it clearly with a healthcare professional. Individual naming and clear unit quantities make everyday comparisons straightforward.",
      },
      {
        id: "directions-and-cautions",
        heading: "Read directions and cautions alongside ingredients",
        body: "Storage notes, allergen disclosures, and guidance on taking a product with food or sufficient water are practical details—not fine print. In a transparent storefront, these notes belong directly beside the primary product description rather than hidden inside low-resolution packaging thumbnails.",
      },
    ],
    relatedProductSlugs: ["daily-essentials", "whole-plant-fibre-blend"],
  },
  {
    id: "building-steady-routines",
    slug: "building-steady-routines",
    topicId: "everyday-habits",
    kicker: "Everyday habits",
    title: "Why smaller, repeatable routines outlast ambitious stacks.",
    readTime: "3 min read",
    publishedLabel: "Editorial guide · 02",
    publishedDate: "November 21, 2026",
    authorName: "Ossaryn Editorial Desk",
    authorRole: "Everyday Routines & Design",
    authorNote: "Ossaryn Editorial Studio",
    excerpt:
      "Complexity often turns simple wellness intentions into cupboard clutter. Focusing on one or two well-understood staples makes consistency far easier to maintain.",
    imageUrl: editorialHeroImage,
    imageAlt:
      "Unbranded matte forest-green glass jar and warm ivory ceramic vessel arranged on travertine stone alongside eucalyptus leaves.",
    keyTakeaways: [
      "Ordinary consistency beats elaborate multi-bottle regimens that add friction to busy mornings.",
      "Match physical format—capsule, powder, sachet, or liquid—to habits you already keep.",
      "Treat nutrition products strictly as optional complements to varied meals, movement, and sleep.",
    ],
    sections: [
      {
        id: "friction-decides-consistency",
        heading: "Friction decides consistency",
        body: "A routine that requires five jars, separate mixing tools, and multiple reminders rarely survives an ordinary work week. Matching format to habits you already maintain—whether a morning glass of water or a pre-measured sachet in a commuter bag—keeps things realistic.",
      },
      {
        id: "food-rest-movement-first",
        heading: "Start from food, rest, and movement fundamentals",
        body: "Nutrition products are meant to complement everyday meals, hydration, movement, and sleep—never substitute for them. Honest wellness education treats supplementation as optional and secondary to daily basics.",
      },
      {
        id: "periodic-cupboard-review",
        heading: "Review your cupboard periodically",
        body: "Before adding something new, pause to check whether existing items are being used comfortably and whether their serving guidance overlaps. Restraint saves both money and mental clutter.",
      },
    ],
    relatedProductSlugs: ["plant-protein", "single-serve-mix"],
  },
  {
    id: "understanding-replenishment",
    slug: "understanding-replenishment",
    topicId: "purchasing",
    kicker: "Thoughtful purchasing",
    title: "How optional replenishment should work in a respectful store.",
    readTime: "3 min read",
    publishedLabel: "Editorial guide · 03",
    publishedDate: "November 28, 2026",
    authorName: "Ossaryn Editorial Desk",
    authorRole: "Customer Experience Research",
    authorNote: "Ossaryn Editorial Studio",
    excerpt:
      "Recurring delivery can be convenient when a customer asks for it—and frustrating when it is forced. Clear cadence controls and reminder notices keep customers in charge.",
    imageUrl: detailPowderRitualImage,
    imageAlt:
      "Matte stoneware scoop, fine pale botanical powder in a ceramic dish, and fluted glass of water on honed travertine.",
    keyTakeaways: [
      "One-time purchase should always be the default selection on every product page.",
      "Skipping a shipment, shifting dates, or cancelling should take the same effort as opting in.",
      "Advance reminders give customers time to check actual cupboard inventory before renewal.",
    ],
    sections: [
      {
        id: "one-time-default",
        heading: "One-time purchase as the default",
        body: "Customers should never have to untick a hidden box or decode confusing discount pricing to avoid a recurring charge. In the Ossaryn concept, every product defaults to a single sample purchase, with optional replenishment clearly separated.",
      },
      {
        id: "plain-language-cadence",
        heading: "Plain-language cadence controls",
        body: "If replenishment were offered in a live store, skipping an upcoming date, adjusting from 30 to 45 or 60 days, or cancelling outright should happen directly inside the customer account with zero retention hurdles.",
      },
      {
        id: "reminders-before-renewal",
        heading: "Reminders before renewal",
        body: "Real routines fluctuate around travel, seasons, and changing schedules. Clear advance notification several days prior to a scheduled order prevents unwanted surplus jars from piling up.",
      },
    ],
    relatedProductSlugs: ["daily-essentials", "evening-mineral-blend"],
  },
  {
    id: "evaluating-excipients-and-formats",
    slug: "evaluating-excipients-and-formats",
    topicId: "quality",
    kicker: "Sourcing & quality",
    title: "Understanding non-active ingredients, capsule shells, and delivery formats.",
    readTime: "4 min read",
    publishedLabel: "Editorial guide · 04",
    publishedDate: "December 2, 2026",
    authorName: "Ossaryn Editorial Desk",
    authorRole: "Format & Packaging Standards",
    authorNote: "Ossaryn Editorial Studio",
    excerpt:
      "Excipients, capsule materials, and liquid carriers are often overlooked on nutrition labels. Knowing what role they play helps you evaluate any product calmly.",
    imageUrl: detailCapsulesImage,
    imageAlt:
      "Unbranded neutral plant-cellulose capsules resting on a matte pale stoneware dish beside fresh eucalyptus.",
    keyTakeaways: [
      "Non-active ingredients often serve practical stability, flow, or moisture-control purposes.",
      "Capsule shells can be gelatin-based or plant-cellulose (HPMC), which matters for dietary preferences.",
      "Clear storefronts list both active and non-active components openly before checkout.",
    ],
    sections: [
      {
        id: "why-non-active-ingredients-appear",
        heading: "Why non-active ingredients appear on labels",
        body: "Dry powders and capsules move through filling equipment and sit in cupboards across changing humidity levels. Small amounts of flow agents, stabilizers, or plant fibres are sometimes necessary to keep serving weights accurate from the first capsule to the last.",
      },
      {
        id: "capsule-shells-dietary-visibility",
        heading: "Capsule shells and dietary visibility",
        body: "Plant-derived cellulose shells and animal-derived gelatin shells look nearly identical at a glance. Publishing the exact shell material clearly near the top of an ingredient panel saves customers from hunting through footnotes.",
      },
      {
        id: "carrier-transparency",
        heading: "Liquid and powder carrier transparency",
        body: "With liquid drops and drink mixes, dilution mediums, natural acids, and flavouring systems shape both taste and shelf stability. Plain naming allows people with sensitivities to make informed decisions quickly.",
      },
    ],
    relatedProductSlugs: ["botanical-electrolyte-drops", "evening-mineral-blend"],
  },
  {
    id: "questions-for-your-clinician",
    slug: "questions-for-your-clinician",
    topicId: "label-literacy",
    kicker: "Label literacy",
    title: "Practical questions to bring to a pharmacist or healthcare professional.",
    readTime: "3 min read",
    publishedLabel: "Editorial guide · 05",
    publishedDate: "December 5, 2026",
    authorName: "Ossaryn Editorial Desk",
    authorRole: "Responsible Nutrition Guidance",
    authorNote: "Ossaryn Editorial Studio",
    excerpt:
      "Online product copy can explain format and label layout, but personalized health decisions belong with a qualified professional who knows your context.",
    imageUrl: journalEditorialImage,
    imageAlt:
      "Sunlit travertine table with open linen notebook, dried botanicals in ceramic bowl, and glass carafe.",
    keyTakeaways: [
      "Bring the full ingredient list—not just a brand name—when asking a pharmacist about interactions.",
      "Ask specifically about timing alongside prescription medications, meals, or other daily staples.",
      "Be cautious of any brand implying its supplements replace medical evaluation or treatment.",
    ],
    sections: [
      {
        id: "share-complete-label",
        heading: "Share the complete label, including non-active materials",
        body: "When checking whether a real nutrition supplement makes sense for you, sharing the exact nutrient forms, serving sizes, and excipient list makes a pharmacist's or doctor's review much more accurate than sharing a product's marketing title alone.",
      },
      {
        id: "ask-about-spacing",
        heading: "Ask about spacing and everyday timing",
        body: "Some real-world minerals and dry fibres can affect how medications are absorbed when taken at the same hour. A brief check on spacing—such as morning versus evening—can avoid unintended overlap.",
      },
      {
        id: "editorial-boundaries",
        heading: "Keep editorial boundaries clear",
        body: "Ossaryn is an illustrative portfolio storefront. Nothing published in our journal or product pages is medical, diagnostic, or regulatory advice, and no concept item represents a live or approved health product.",
      },
    ],
    relatedProductSlugs: ["whole-plant-fibre-blend", "daily-essentials"],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedJournalArticles(currentSlug: string, limit = 3): JournalArticle[] {
  const current = getJournalArticleBySlug(currentSlug);
  const sameTopic = JOURNAL_ARTICLES.filter(
    (article) => article.slug !== currentSlug && current && article.topicId === current.topicId,
  );
  const others = JOURNAL_ARTICLES.filter(
    (article) => article.slug !== currentSlug && (!current || article.topicId !== current.topicId),
  );
  return [...sameTopic, ...others].slice(0, limit);
}
