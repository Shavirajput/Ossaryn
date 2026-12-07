import dailyEssentialsImage from "@/assets/images/ossaryn_daily_essentials_1796373618932.jpg";
import detailCapsulesImage from "@/assets/images/ossaryn_detail_capsules_1796375079194.jpg";
import detailPowderRitualImage from "@/assets/images/ossaryn_detail_powder_ritual_1796375076698.jpg";
import editorialHeroImage from "@/assets/images/ossaryn_editorial_hero_1796373613657.jpg";
import eveningMineralsImage from "@/assets/images/ossaryn_evening_minerals_1796373618751.jpg";
import fiberGreensImage from "@/assets/images/ossaryn_fiber_greens_1796375074414.jpg";
import hydrationDropsImage from "@/assets/images/ossaryn_hydration_drops_1796375076576.jpg";
import journalEditorialImage from "@/assets/images/ossaryn_journal_editorial_1796373617342.jpg";
import plantProteinImage from "@/assets/images/ossaryn_plant_protein_1796373615486.jpg";
import singleServeMixImage from "@/assets/images/ossaryn_single_serve_mix_1796373617950.jpg";

export type CategoryId = "all" | "foundations" | "active" | "evening" | "hydration";

export type ProductCategoryId = Exclude<CategoryId, "all">;

export type ProductSortOption = "relevance" | "price-asc" | "price-desc";

export type ReplenishmentCadence = "one-time" | "30-days" | "45-days" | "60-days";

export type ProductGalleryItem = {
  id: string;
  url: string;
  alt: string;
  caption: string;
};

export type ProductIngredientRow = {
  name: string;
  role: string;
  illustrativeAmount: string;
  note: string;
};

export type ProductFaq = {
  id: string;
  question: string;
  answer: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  format: string;
  servingSummary: string;
  price: number;
  relevanceRank: number;
  featuredOnHome: boolean;
  imageUrl: string;
  imageAlt: string;
  gallery: ProductGalleryItem[];
  shortDescription: string;
  longDescription: string;
  conceptFocus: string;
  labelOutline: string[];
  ingredients: ProductIngredientRow[];
  allergens: {
    dietaryFormat: string;
    freeFromNote: string;
    crossContactNote: string;
  };
  usage: {
    servingSize: string;
    timing: string;
    preparation: string;
    storage: string;
  };
  cautions: string[];
  cautionNote: string;
  transparency: {
    batchRecordModel: string;
    originApproach: string;
    packagingNote: string;
    verificationNote: string;
  };
  faqs: ProductFaq[];
};

export type CartLine = {
  product: Product;
  quantity: number;
  cadence: ReplenishmentCadence;
};

export const SHOP_CATEGORY_FILTERS: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All products" },
  { id: "foundations", label: "Daily foundations" },
  { id: "active", label: "Active living" },
  { id: "evening", label: "Evening routines" },
  { id: "hydration", label: "Hydration & drops" },
];

export const SHOP_SORT_OPTIONS: { id: ProductSortOption; label: string }[] = [
  { id: "relevance", label: "Relevance" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

export const ALL_PRODUCTS: Product[] = [
  {
    id: "daily-essentials",
    slug: "daily-essentials",
    name: "Daily Essentials",
    category: "foundations",
    categoryLabel: "Daily foundations",
    format: "Capsule concept",
    servingSummary: "60 illustrative capsules · 30-day format",
    price: 32,
    relevanceRank: 1,
    featuredOnHome: true,
    imageUrl: dailyEssentialsImage,
    imageAlt:
      "Unbranded matte forest-green apothecary glass jar with warm ivory paper label on pale travertine stone.",
    gallery: [
      {
        id: "vessel",
        url: dailyEssentialsImage,
        alt: "Unbranded matte forest-green apothecary glass jar with warm ivory paper label on pale travertine stone.",
        caption: "Primary concept vessel · Matte forest-green glass jar",
      },
      {
        id: "capsules",
        url: detailCapsulesImage,
        alt: "Unbranded neutral plant-cellulose capsules resting on a matte stoneware dish beside fresh eucalyptus.",
        caption: "Illustrative capsule texture · Plant-derived shell concept",
      },
      {
        id: "editorial",
        url: editorialHeroImage,
        alt: "Unbranded forest-green glass jar paired with a warm ivory vessel and botanical leaves on travertine.",
        caption: "Routine pairing · Shown alongside companion Ossaryn vessels",
      },
    ],
    shortDescription:
      "An illustrative foundational capsule concept designed to demonstrate how serving context and cautions appear cleanly.",
    longDescription:
      "Daily Essentials models Ossaryn's foundational morning vessel. Rather than crowding a front label with broad wellness promises, this concept organizes serving size, plain-language ingredient naming, excipient disclosure, and everyday cautions into a clear, readable structure before you decide.",
    conceptFocus: "Routine baseline example",
    labelOutline: [
      "Intended everyday context stated in plain language at the top of the label",
      "Serving size, timing notes, and full ingredient naming without proprietary blends",
      "Clear storage directions, lot reference placeholder, and general caution statements",
    ],
    ingredients: [
      {
        name: "Core micronutrient group (illustrative placeholder)",
        role: "Everyday dietary baseline example",
        illustrativeAmount: "Per 2-capsule sample serving",
        note: "In a live product, each individual nutrient form and exact unit weight would be listed separately.",
      },
      {
        name: "Plant-cellulose capsule shell (HPMC concept)",
        role: "Delivery format",
        illustrativeAmount: "Listed by full material name",
        note: "Shown explicitly so vegan and dietary-preference shoppers do not need to search fine print.",
      },
      {
        name: "Flow and stability excipients (if required)",
        role: "Manufacturing consistency",
        illustrativeAmount: "Disclosed without omission",
        note: "Every non-active ingredient would appear directly beneath primary components.",
      },
    ],
    allergens: {
      dietaryFormat: "Plant-derived capsule concept (illustrative)",
      freeFromNote:
        "No live allergen-free certification is claimed. A commercial release would publish tested allergen statements matching local labelling laws.",
      crossContactNote:
        "Shared-facility cross-contact disclosures would be printed directly beside the ingredient table.",
    },
    usage: {
      servingSize: "Illustrative example: 2 capsules once daily",
      timing: "Planned for morning or midday alongside a regular meal and a full glass of water.",
      preparation:
        "Swallow whole with water; not designed to be opened unless specified on a verified label.",
      storage: "Keep tightly closed in a cool, dry cupboard away from direct light and humidity.",
    },
    cautions: [
      "Intended for adult portfolio illustration only; not formulated for children.",
      "Before starting any real nutrition supplement—especially during pregnancy, nursing, or while taking medication—consult a qualified healthcare professional.",
      "Do not treat nutrition products as a substitute for varied everyday meals or medical care.",
    ],
    cautionNote:
      "Illustrative concept only. No real formula, nutrient amounts, or health claims are represented.",
    transparency: {
      batchRecordModel:
        "Each production run in a live store would carry a readable lot code linking to plain-language identity and purity summaries.",
      originApproach:
        "Manufacturing location and primary material origins would be documented where contractually verifiable.",
      packagingNote:
        "Designed around UV-protective reusable or recyclable glass paired with uncoated paper labelling.",
      verificationNote:
        "No laboratory reports, certifications, or regulatory approvals exist for this fictional concept.",
    },
    faqs: [
      {
        id: "de-formula",
        question: "Does Daily Essentials contain an actual micronutrient formula?",
        answer:
          "No. Daily Essentials is a fictional portfolio concept created to demonstrate how Ossaryn structures transparent product pages and clear labelling.",
      },
      {
        id: "de-subscription",
        question: "Do I have to subscribe to add this concept item to the bag?",
        answer:
          "No. One-time purchase is selected by default across every Ossaryn concept item. Optional replenishment cadences are shown strictly as a preview.",
      },
      {
        id: "de-allergens",
        question: "Why are exact allergen-free seals not shown?",
        answer:
          "Because this is a fictional concept, Ossaryn intentionally avoids inventing certifications or tested allergen claims that have not been substantiated.",
      },
    ],
  },
  {
    id: "plant-protein",
    slug: "plant-protein",
    name: "Plant Protein",
    category: "active",
    categoryLabel: "Active living",
    format: "Powder concept",
    servingSummary: "750 g illustrative canister · 25 servings",
    price: 38,
    relevanceRank: 2,
    featuredOnHome: true,
    imageUrl: plantProteinImage,
    imageAlt:
      "Unbranded sculptural matte ivory cylindrical powder canister with forest-green lid on pale limestone.",
    gallery: [
      {
        id: "vessel",
        url: plantProteinImage,
        alt: "Unbranded sculptural matte ivory cylindrical powder canister with forest-green lid on pale limestone.",
        caption: "Primary concept vessel · Matte ivory countertop canister",
      },
      {
        id: "ritual",
        url: detailPowderRitualImage,
        alt: "Matte stoneware scoop, fine pale botanical powder in a ceramic dish, and fluted glass of water on travertine.",
        caption: "Illustrative mixing ritual · Measured scoop and plain water",
      },
      {
        id: "journal",
        url: journalEditorialImage,
        alt: "Open linen notebook, stoneware botanical bowl, and glass carafe on a sunlit travertine table.",
        caption: "Editorial context · Transparent scoop and serving notes",
      },
    ],
    shortDescription:
      "A refill-minded powder canister concept illustrating transparent macronutrient layout, mixing guidance, and allergen visibility.",
    longDescription:
      "Plant Protein demonstrates how an everyday active-living powder can feel calm on a kitchen counter while presenting clear scoop measurements, full plant-source naming, and straightforward preparation notes without exaggerated athletic slogans.",
    conceptFocus: "Everyday movement example",
    labelOutline: [
      "Full plant-source naming with clear allergen and cross-contact disclosures",
      "Scoop measurement shown in both grams and household volume for consistency",
      "Unflavoured and lightly flavoured preparation notes without exaggerated promises",
    ],
    ingredients: [
      {
        name: "Whole plant protein base (illustrative placeholder)",
        role: "Primary protein source example",
        illustrativeAmount: "30 g illustrative scoop",
        note: "Each individual plant source (such as pea, seed, or legume) would be named in descending order by weight.",
      },
      {
        name: "Natural texture & dispersion notes",
        role: "Mixability context",
        illustrativeAmount: "Listed transparently",
        note: "Any gums, fibres, or flavouring agents would be stated plainly rather than hidden behind generic labels.",
      },
      {
        name: "Sweetener disclosure line",
        role: "Taste profile clarity",
        illustrativeAmount: "Unflavoured concept default",
        note: "Clearly distinguishes unflavoured blends from lightly sweetened variants before purchase.",
      },
    ],
    allergens: {
      dietaryFormat: "Plant-based powder concept (illustrative)",
      freeFromNote: "No verified allergen-free certification is claimed in this concept preview.",
      crossContactNote:
        "In a live production facility, potential contact with tree nuts, soy, sesame, or gluten would be disclosed prominently.",
    },
    usage: {
      servingSize: "Illustrative example: 1 level scoop (~30 g)",
      timing:
        "Flexible everyday use—after movement, blended into breakfast oats, or as a midday shake.",
      preparation:
        "Stir or shake into 250–300 ml of cold water or plant milk; allow 20 seconds to settle for smoother texture.",
      storage: "Reseal the matte lid firmly after scooping and store in a cool, dry place.",
    },
    cautions: [
      "Intended as an illustrative food-style powder concept, not a meal replacement.",
      "Review complete ingredient and allergen disclosures before consuming any real plant-based protein powder.",
      "Consult a healthcare professional or registered dietitian if you have specific dietary or medical protein needs.",
    ],
    cautionNote:
      "Illustrative concept only. Packaging, weight, and sample pricing are fictional portfolio examples.",
    transparency: {
      batchRecordModel:
        "Live batches would document protein assay verification and heavy-metal screening summaries by lot.",
      originApproach:
        "Primary crop sourcing regions and blending facility details would be outlined plainly on the product page.",
      packagingNote:
        "Conceptualized as a durable countertop canister designed to pair with lower-weight refill pouches.",
      verificationNote:
        "All standards shown here are proposed concept benchmarks—not verified test results for a real powder.",
    },
    faqs: [
      {
        id: "pp-grams",
        question: "Why isn't an exact gram count of protein listed on this page?",
        answer:
          "Because Plant Protein is a fictional concept, Ossaryn avoids inventing fabricated nutritional panel numbers or unverified amino-acid claims.",
      },
      {
        id: "pp-scoop",
        question: "How would serving measurements be presented in a live version?",
        answer:
          "Both gram weight and approximate household tablespoons would be printed clearly so customers do not rely solely on a buried plastic scoop.",
      },
      {
        id: "pp-refill",
        question: "Are refill pouches currently available to order?",
        answer:
          "No. Nothing on this site is for sale; the canister and refill idea are illustrative storefront design concepts.",
      },
    ],
  },
  {
    id: "single-serve-mix",
    slug: "single-serve-mix",
    name: "Single-Serve Mix",
    category: "active",
    categoryLabel: "Active living",
    format: "Sachet concept",
    servingSummary: "20 illustrative sachets · Travel format",
    price: 24,
    relevanceRank: 3,
    featuredOnHome: true,
    imageUrl: singleServeMixImage,
    imageAlt:
      "Three unbranded matte earth-stone single-serve sachets stacked beside a clear fluted glass of water on travertine stone.",
    gallery: [
      {
        id: "sachets",
        url: singleServeMixImage,
        alt: "Three unbranded matte earth-stone single-serve sachets stacked beside a clear fluted glass of water on travertine stone.",
        caption: "Primary concept format · Matte earth-stone single-serve sachets",
      },
      {
        id: "ritual",
        url: detailPowderRitualImage,
        alt: "Matte stoneware scoop, pale botanical powder, and fluted glass of water on travertine stone.",
        caption: "Preparation study · Designed for plain cold water",
      },
      {
        id: "editorial",
        url: editorialHeroImage,
        alt: "Unbranded wellness vessels and eucalyptus sprigs arranged on pale travertine stone.",
        caption: "Ossaryn visual system · Natural stone and earth palette",
      },
    ],
    shortDescription:
      "Pre-portioned hydration and botanical mix sachets illustrating portable formatting with readable tear-and-mix instructions.",
    longDescription:
      "Single-Serve Mix explores portable nutrition packaging where individual sachets remain completely legible even after leaving the outer carton. Every packet is designed to carry clear water ratios, directions, and caution notes without sacrificing calm typography.",
    conceptFocus: "Portable routine example",
    labelOutline: [
      "Individual sachet printing planned for full legibility away from the outer carton",
      "Recommended water ratio and mixing steps stated concisely on every packet",
      "Packaging material and local recycling guidance documented transparently",
    ],
    ingredients: [
      {
        name: "Botanical & mineral mix base (illustrative placeholder)",
        role: "Portable water-mix concept",
        illustrativeAmount: "1 pre-measured sachet",
        note: "Individual mineral salts, botanical extracts, and exact milligram amounts would be published openly in a live product.",
      },
      {
        name: "Acidity & taste balance components",
        role: "Palatability",
        illustrativeAmount: "Full naming disclosed",
        note: "Citrus acids or natural botanicals would be named clearly without vague flavour umbrellas.",
      },
      {
        name: "Anti-caking agents (where needed)",
        role: "Moisture stability",
        illustrativeAmount: "Disclosed on every packet",
        note: "Listed plainly alongside active materials so travellers can verify every component.",
      },
    ],
    allergens: {
      dietaryFormat: "Single-serve dry mix concept (illustrative)",
      freeFromNote:
        "No tested allergen-free certification is claimed for this illustrative concept.",
      crossContactNote:
        "Facility allergen statements would appear on both the outer carton and individual sachets.",
    },
    usage: {
      servingSize: "Illustrative example: 1 sachet mixed into water",
      timing:
        "Suited to travel days, commutes, or active afternoons when carrying a jar is impractical.",
      preparation:
        "Tear cleanly, pour into 350–500 ml of cold water, and stir or shake until dissolved.",
      storage: "Store unopened sachets in a dry bag or cupboard away from heat.",
    },
    cautions: [
      "Illustrative travel-format concept only; no electrolyte concentrations or hydration claims are made.",
      "Individuals monitoring sodium or mineral intake should always review verified nutrition panels with a healthcare professional.",
      "Do not consume damaged or unsealed packets in any real-world nutrition product.",
    ],
    cautionNote:
      "Illustrative concept only. No real product ingredients, electrolyte profile, or approvals exist.",
    transparency: {
      batchRecordModel:
        "Each sachet would be embossed with a lot number and best-before date matching the outer carton.",
      originApproach:
        "Sachet barrier film composition and disposal guidance would be described honestly without vague eco-buzzwords.",
      packagingNote: "Compact 20-packet paperboard carton sized to reduce empty shipping volume.",
      verificationNote:
        "No third-party testing, certifications, or commercial production apply to this portfolio example.",
    },
    faqs: [
      {
        id: "ssm-recyclable",
        question: "Are the concept sachets claimed to be compostable or recyclable?",
        answer:
          "No. Single-serve moisture barriers vary by region, so a live Ossaryn release would state the exact material structure and local disposal reality honestly.",
      },
      {
        id: "ssm-water",
        question: "Why does the concept emphasize printing directions on every sachet?",
        answer:
          "People often pack two or three sachets without the outer box. Clear per-sachet directions keep serving ratios and cautions accessible on the go.",
      },
      {
        id: "ssm-order",
        question: "Can I buy a sample pack?",
        answer: "No. All items in the Ossaryn catalog are non-commercial portfolio examples.",
      },
    ],
  },
  {
    id: "evening-mineral-blend",
    slug: "evening-mineral-blend",
    name: "Evening Mineral Blend",
    category: "evening",
    categoryLabel: "Evening routines",
    format: "Botanical capsule concept",
    servingSummary: "60 illustrative capsules · Evening format",
    price: 34,
    relevanceRank: 4,
    featuredOnHome: true,
    imageUrl: eveningMineralsImage,
    imageAlt:
      "Unbranded smoked olive-amber glass apothecary bottle with ivory paper label on a warm sandstone block.",
    gallery: [
      {
        id: "bottle",
        url: eveningMineralsImage,
        alt: "Unbranded smoked olive-amber glass apothecary bottle with ivory paper label on a warm sandstone block.",
        caption: "Primary concept vessel · Smoked olive-amber apothecary glass",
      },
      {
        id: "capsules",
        url: detailCapsulesImage,
        alt: "Unbranded neutral botanical capsules neatly arranged on a pale stoneware dish beside eucalyptus.",
        caption: "Illustrative format · Evening capsule concept",
      },
      {
        id: "journal",
        url: journalEditorialImage,
        alt: "Open linen notebook, stoneware bowl with dried botanicals, and water carafe on travertine.",
        caption: "Editorial context · Calm evening routine study",
      },
    ],
    shortDescription:
      "An evening routine vessel concept showing how timing guidance, sensitivity cautions, and non-clinical language stay grounded.",
    longDescription:
      "Evening Mineral Blend models how an end-of-day nutrition concept can communicate routine timing clearly while resisting sleep-cure rhetoric. Copy stays calm, transparent, and explicit about boundaries and professional guidance.",
    conceptFocus: "Evening wind-down example",
    labelOutline: [
      "Clear evening timing context without implying treatment or clinical sleep outcomes",
      "Explicit note encouraging consultation with a qualified healthcare professional when needed",
      "Complete excipient and capsule-shell transparency listed alongside primary materials",
    ],
    ingredients: [
      {
        name: "Evening mineral & botanical complex (illustrative placeholder)",
        role: "End-of-day routine example",
        illustrativeAmount: "Per 2-capsule sample serving",
        note: "A live formula would identify exact mineral chelate forms and botanical plant parts without clinical sleep claims.",
      },
      {
        name: "Botanical capsule shell (illustrative)",
        role: "Delivery format",
        illustrativeAmount: "Full material disclosure",
        note: "Uncoloured plant-derived shell concept avoiding synthetic dyes.",
      },
      {
        name: "Non-active excipients (if present)",
        role: "Production stability",
        illustrativeAmount: "Listed individually",
        note: "Disclosed transparently alongside primary materials for sensitivity awareness.",
      },
    ],
    allergens: {
      dietaryFormat: "Botanical capsule concept (illustrative)",
      freeFromNote: "No allergen-free certification or clinical safety clearance is represented.",
      crossContactNote:
        "Full allergen and cross-contact disclosures would accompany every verified batch label.",
    },
    usage: {
      servingSize: "Illustrative example: 2 capsules in the evening",
      timing: "Positioned around a calm evening meal or pre-bedtime routine, paired with water.",
      preparation: "Take with a glass of water as directed on a substantiated product label.",
      storage: "Store in the smoked glass vessel with the cap sealed away from bathroom humidity.",
    },
    cautions: [
      "Not intended to diagnose, treat, cure, or prevent sleep disorders or any medical condition.",
      "Always speak with a qualified healthcare practitioner before combining evening mineral or botanical supplements with prescription medications.",
      "Keep all nutrition products out of reach of children.",
    ],
    cautionNote:
      "Illustrative concept only. Not medical advice and not a real or regulated health product.",
    transparency: {
      batchRecordModel:
        "Lot-level identity and purity summaries would be maintained for every production run before sale.",
      originApproach:
        "Botanical plant parts and mineral compound forms would be stated explicitly instead of generic ingredient nicknames.",
      packagingNote:
        "Smoked amber-olive glass chosen conceptually to shield light-sensitive botanical materials.",
      verificationNote: "Proposed editorial standards only; no real formula or approval exists.",
    },
    faqs: [
      {
        id: "emb-sleep",
        question: "Does Ossaryn claim this product improves sleep?",
        answer:
          "No. Ossaryn intentionally avoids making clinical or health-outcome claims for fictional concept items.",
      },
      {
        id: "emb-glass",
        question: "Why is this concept shown in smoked amber-olive glass?",
        answer:
          "Dark glass illustrates a thoughtful packaging choice for light-sensitive dry capsules while fitting Ossaryn's restrained natural visual system.",
      },
      {
        id: "emb-combine",
        question: "Can this concept be paired with other items in the bag?",
        answer:
          "Yes—you can add multiple illustrative items and cadences to the concept bag to preview quantity updates and subtotal calculations.",
      },
    ],
  },
  {
    id: "whole-plant-fibre-blend",
    slug: "whole-plant-fibre-blend",
    name: "Whole-Plant Fibre Blend",
    category: "foundations",
    categoryLabel: "Daily foundations",
    format: "Daily powder concept",
    servingSummary: "450 g illustrative jar · 30 servings",
    price: 36,
    relevanceRank: 5,
    featuredOnHome: false,
    imageUrl: fiberGreensImage,
    imageAlt:
      "Unbranded sculptural matte warm sage-stone ceramic canister with earth-toned lid and ivory linen band on travertine.",
    gallery: [
      {
        id: "jar",
        url: fiberGreensImage,
        alt: "Unbranded sculptural matte warm sage-stone ceramic canister with earth-toned lid and ivory linen band on travertine.",
        caption: "Primary concept vessel · Matte sage-stone ceramic canister",
      },
      {
        id: "ritual",
        url: detailPowderRitualImage,
        alt: "Matte stoneware scoop, fine pale botanical powder in a tasting dish, and glass of water on travertine.",
        caption: "Serving texture study · Stirred into water or morning bowls",
      },
      {
        id: "journal",
        url: journalEditorialImage,
        alt: "Open linen notebook, dried botanicals in stoneware bowl, and clear water carafe on travertine.",
        caption: "Editorial context · Plain-language fibre introduction guidance",
      },
    ],
    shortDescription:
      "A gentle daily fibre powder concept demonstrating gradual-introduction guidance, water pairing notes, and whole-food context.",
    longDescription:
      "Whole-Plant Fibre Blend explores how digestive-routine staples benefit from practical, patient instructions. Rather than rushing a full scoop on day one, the concept label highlights gradual pacing, adequate water intake, and whole-food foundations.",
    conceptFocus: "Steady morning habit example",
    labelOutline: [
      "Gradual half-scoop introduction notes highlighted right beside serving size",
      "Soluble and insoluble plant sources named individually in plain English",
      "Clear reminder to drink adequate water whenever using dry fibre powders",
    ],
    ingredients: [
      {
        name: "Plant fibre blend (illustrative placeholder)",
        role: "Soluble & insoluble fibre example",
        illustrativeAmount: "15 g illustrative scoop",
        note: "Each botanical hull, root, or seed source would be listed individually by weight.",
      },
      {
        name: "Unflavoured whole-plant profile",
        role: "Culinary versatility",
        illustrativeAmount: "Zero synthetic colours concept",
        note: "Designed conceptually to blend quietly into water, oats, or smoothies.",
      },
    ],
    allergens: {
      dietaryFormat: "Whole-plant dry blend concept (illustrative)",
      freeFromNote:
        "No certified gluten-free or allergen-free claim is made for this illustrative concept.",
      crossContactNote:
        "Seed, grain, and shared-equipment disclosures would appear prominently on any commercial pack.",
    },
    usage: {
      servingSize:
        "Illustrative example: Start with half a scoop, then build to 1 level scoop daily",
      timing: "Commonly paired with breakfast or midday hydration.",
      preparation:
        "Whisk promptly into at least 250 ml of water, or fold into yogurt or oatmeal, followed by additional water.",
      storage: "Keep the earth-toned lid tightly seated in a dry pantry away from steam.",
    },
    cautions: [
      "Always pair real dry fibre supplements with sufficient liquid and follow verified label directions.",
      "Space real fibre supplements away from medications according to guidance from a pharmacist or healthcare professional.",
      "Illustrative portfolio concept only—no live formula or digestive health claims are represented.",
    ],
    cautionNote:
      "Illustrative concept only. No real fibre grams, clinical results, or regulatory approvals are represented.",
    transparency: {
      batchRecordModel:
        "Lot documentation in a live store would track microbial screening, moisture control, and ingredient identity.",
      originApproach:
        "Plant-source harvest origins and milling methods would be summarized clearly without marketing embellishments.",
      packagingNote:
        "Reusable matte ceramic-finish vessel concept designed to stay out on a countertop.",
      verificationNote: "All standards described here are proposed concept practices only.",
    },
    faqs: [
      {
        id: "wpf-gradual",
        question: "Why does the usage note mention starting with a smaller portion?",
        answer:
          "It illustrates how thoughtful nutrition copy provides practical, realistic pacing instructions rather than one-size-fits-all slogans.",
      },
      {
        id: "wpf-food",
        question: "Does this replace dietary fibre from whole foods?",
        answer:
          "No. Ossaryn's editorial philosophy treats nutrition concepts as optional complements to everyday meals—never substitutes.",
      },
      {
        id: "wpf-live",
        question: "Is Whole-Plant Fibre Blend available for purchase?",
        answer:
          "No. It is an illustrative product entry created for the Ossaryn Shop and Product Detail experience.",
      },
    ],
  },
  {
    id: "botanical-electrolyte-drops",
    slug: "botanical-electrolyte-drops",
    name: "Botanical Electrolyte Drops",
    category: "hydration",
    categoryLabel: "Hydration & drops",
    format: "Liquid drop concept",
    servingSummary: "50 ml illustrative dropper · ~50 servings",
    price: 28,
    relevanceRank: 6,
    featuredOnHome: false,
    imageUrl: hydrationDropsImage,
    imageAlt:
      "Unbranded matte deep forest-green glass dropper bottle with black pipette cap and blank ivory paper label on pale travertine.",
    gallery: [
      {
        id: "dropper",
        url: hydrationDropsImage,
        alt: "Unbranded matte deep forest-green glass dropper bottle with black pipette cap and blank ivory paper label on pale travertine.",
        caption: "Primary concept vessel · Matte forest-green glass dropper bottle",
      },
      {
        id: "ritual",
        url: detailPowderRitualImage,
        alt: "Clear fluted glass of water alongside ceramic vessels on honed travertine stone in morning light.",
        caption: "Daily hydration context · Measured drops in plain water",
      },
      {
        id: "editorial",
        url: editorialHeroImage,
        alt: "Unbranded forest-green and ivory apothecary vessels with eucalyptus leaves on travertine.",
        caption: "Ossaryn apothecary series · Tactile glass and stone system",
      },
    ],
    shortDescription:
      "A concentrated liquid dropper concept showing calibrated pipette measurements, dilution guidance, and minimalist glass packaging.",
    longDescription:
      "Botanical Electrolyte Drops illustrates a compact liquid format built around calibrated dilution. The concept prioritizes clear dropper markings, straightforward taste expectations, and honest mineral-intake cautions.",
    conceptFocus: "Calibrated hydration example",
    labelOutline: [
      "Graduated dropper measurement specified in millilitres and approximate drops",
      "Explicit dilution ratio printed near the top of the label for comfortable taste",
      "Clear mineral-intake caution line for individuals managing dietary sodium",
    ],
    ingredients: [
      {
        name: "Concentrated mineral solution (illustrative placeholder)",
        role: "Unflavoured liquid base example",
        illustrativeAmount: "1 ml illustrative dropper",
        note: "A commercial release would publish exact milligram values for each dissolved mineral per millilitre.",
      },
      {
        name: "Purified water carrier",
        role: "Dilution medium",
        illustrativeAmount: "Listed transparently",
        note: "Clean carrier disclosure with zero artificial dyes or sweeteners in the concept brief.",
      },
    ],
    allergens: {
      dietaryFormat: "Unflavoured liquid drop concept (illustrative)",
      freeFromNote:
        "No certified allergen-free or third-party lab status is claimed in this preview.",
      crossContactNote:
        "Bottling-line allergen protocols would be documented plainly on a commercial label.",
    },
    usage: {
      servingSize: "Illustrative example: 1 calibrated dropper (1 ml) diluted in water",
      timing: "Designed for morning water glasses, desk carafes, or post-walk refreshment.",
      preparation:
        "Always dilute drops into at least 300 ml of plain or sparkling water; do not take undiluted.",
      storage: "Store upright with the glass pipette tightly closed at room temperature.",
    },
    cautions: [
      "Concentrated mineral liquids are intended to be diluted before use; never consume undiluted drops.",
      "People with kidney, blood pressure, or electrolyte-restricted dietary needs should consult a healthcare professional before using real mineral drops.",
      "Illustrative concept only—no mineral concentrations or performance claims are represented.",
    ],
    cautionNote:
      "Illustrative concept only. No live liquid formula, mineral analysis, or approvals exist.",
    transparency: {
      batchRecordModel:
        "Commercial liquid batches would retain stability, mineral-concentration, and microbial verification records by lot.",
      originApproach:
        "Mineral extraction source and bottling facility standards would be stated clearly in plain language.",
      packagingNote:
        "UV-filtering matte forest-green glass bottle paired with a calibrated glass pipette.",
      verificationNote:
        "Proposed transparency model only—no real laboratory certificates are claimed.",
    },
    faqs: [
      {
        id: "bed-dilute",
        question: "Why does the concept emphasize dilution ratios?",
        answer:
          "Concentrated liquid formats are easiest to evaluate when dilution instructions sit right beside serving size instead of hidden in tiny print.",
      },
      {
        id: "bed-pipette",
        question: "Are the dropper measurements calibrated?",
        answer:
          "In a live Ossaryn product, graduated 0.5 ml and 1 ml pipette markings would be included for repeatable dosing. This page is an illustrative concept.",
      },
      {
        id: "bed-purchase",
        question: "Can I add this item to my bag and test quantities?",
        answer:
          "Yes. Adding Botanical Electrolyte Drops updates your concept bag immediately and keeps your subtotal synced across every page.",
      },
    ],
  },
];

export const FEATURED_HOME_PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (product) => product.featuredOnHome,
);

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = ALL_PRODUCTS.filter(
    (candidate) => candidate.id !== product.id && candidate.category === product.category,
  );
  const others = ALL_PRODUCTS.filter(
    (candidate) => candidate.id !== product.id && candidate.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function filterAndSortProducts(
  products: Product[],
  category: CategoryId,
  sortBy: ProductSortOption,
): Product[] {
  const filtered =
    category === "all" ? products : products.filter((item) => item.category === category);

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

export function isValidCategoryId(value: unknown): value is CategoryId {
  return (
    value === "all" ||
    value === "foundations" ||
    value === "active" ||
    value === "evening" ||
    value === "hydration"
  );
}

export function isValidSortOption(value: unknown): value is ProductSortOption {
  return value === "relevance" || value === "price-asc" || value === "price-desc";
}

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
