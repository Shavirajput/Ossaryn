export type PolicySlug = "privacy-policy" | "terms" | "shipping-returns";

export type PolicySection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type PolicyDocument = {
  slug: PolicySlug;
  routePath: `/${PolicySlug}`;
  title: string;
  shortTitle: string;
  kicker: string;
  lastUpdated: string;
  summary: string;
  conceptDisclosure: string;
  sections: PolicySection[];
};

export const POLICY_DOCUMENTS: Record<PolicySlug, PolicyDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    routePath: "/privacy-policy",
    title: "Privacy Policy",
    shortTitle: "Privacy Policy",
    kicker: "Draft concept policy · Requires legal review",
    lastUpdated: "December 2026",
    summary:
      "Structured draft privacy framework explaining how this portfolio storefront handles local browser state today and how a future commercial Ossaryn store would safeguard customer information.",
    conceptDisclosure:
      "Draft concept notice — legal review required: Ossaryn is a fictional nutrition and wellness portfolio concept. This privacy policy is draft illustrative content only and must be reviewed and customized by qualified legal counsel before any commercial launch. No personal data, emails, passwords, or payment details are transmitted to an external server.",
    sections: [
      {
        id: "information-collected",
        heading: "1. Information collected",
        paragraphs: [
          "In this non-commercial concept storefront, no personal data is collected or transmitted to a backend database. Any details entered into interactive demo forms—such as Contact inquiries, Newsletter previews, Sign In, Registration, or Account profile edits—stay strictly within your own browser.",
          "In a future live store, Ossaryn would collect only the minimum details needed to operate an order, such as customer name, email address, shipping address, order history, and customer support correspondence.",
        ],
        bullets: [
          "Concept bag items, wishlist selections, and optional demo profile fields are stored locally in browser sessionStorage (or localStorage only if you explicitly enable 'Remember my concept profile').",
          "Passwords typed into demo authentication forms are validated locally and never stored in browser storage, cookies, or logs.",
          "No payment card numbers, government IDs, or personal health records are requested or collected.",
        ],
      },
      {
        id: "purpose-of-collection",
        heading: "2. Purpose of collection",
        paragraphs: [
          "Within this portfolio preview, local state exists solely to preserve shopping bag subtotals, wishlist selections, and customer account previews as you move across pages.",
          "In a confirmed commercial release, personal information would be processed strictly for order fulfillment, parcel delivery updates, customer support, regulatory record-keeping, and optional editorial newsletters where explicit consent is given.",
        ],
      },
      {
        id: "cookies",
        heading: "3. Cookies & local storage",
        paragraphs: [
          "This portfolio storefront does not run third-party advertising trackers, behavioural retargeting pixels, or cross-site marketing cookies.",
          "Essential browser storage is used only to remember your concept bag and interface preferences. Before commercial operation, a live cookie notice and consent preference center would document every strictly necessary and optional cookie in detail.",
        ],
      },
      {
        id: "data-sharing",
        heading: "4. Data sharing",
        paragraphs: [
          "Ossaryn does not sell or rent customer information. Because no server backend is active in this concept phase, zero user information is shared with external parties.",
          "In a production store, limited order information would be shared solely with essential service providers—such as shipping carriers, transactional email providers, and PCI-compliant payment processors—under strict contractual confidentiality.",
        ],
      },
      {
        id: "data-security",
        heading: "5. Data security",
        paragraphs: [
          "This frontend concept intentionally avoids storing credentials in browser storage and clearly distinguishes concept authentication from production identity systems.",
          "Before commercial launch, Ossaryn would implement HTTPS encryption in transit, server-side password hashing, access-controlled databases, periodic security reviews, and tokenized third-party payment handling.",
        ],
      },
      {
        id: "customer-rights",
        heading: "6. Customer rights",
        paragraphs: [
          "In this browser preview, you can clear your local concept session at any time by signing out, emptying your bag, or clearing site data in your browser settings.",
          "In a live storefront operating under applicable privacy laws (such as PIPEDA in Canada or GDPR where relevant), customers would have straightforward rights to access, correct, export, or request deletion of their personal information and withdraw marketing consent at any time.",
        ],
      },
      {
        id: "contact-information",
        heading: "7. Contact information",
        paragraphs: [
          "Because Ossaryn is an illustrative portfolio concept, no live privacy officer inbox or physical office address is published here. You may test our accessible customer inquiry workflow on the Contact page or consult the Help & FAQ page for concept details.",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    routePath: "/terms",
    title: "Terms & Conditions",
    shortTitle: "Terms & Conditions",
    kicker: "Draft legal terms · Requires pre-launch review",
    lastUpdated: "December 2026",
    summary:
      "Illustrative storefront terms defining website usage, non-commercial order status, transparent product boundaries, intellectual property, and applicable concept policies.",
    conceptDisclosure:
      "Legal review required before commercial launch: Ossaryn is a fictional brand concept created for portfolio demonstration. These draft terms are illustrative placeholders only and must be reviewed and finalized by qualified legal counsel before operating any commercial store.",
    sections: [
      {
        id: "website-usage",
        heading: "1. Website usage",
        paragraphs: [
          "By browsing the Ossaryn concept storefront, you acknowledge that all pages, interactive tools, account dashboards, and editorial guides are provided strictly for design, architectural, and portfolio demonstration.",
          "You agree not to misuse interactive forms, attempt unauthorized access to underlying infrastructure, or represent this illustrative concept website as an active commercial retailer.",
        ],
      },
      {
        id: "orders",
        heading: "2. Orders",
        paragraphs: [
          "No real orders, payment authorizations, subscriptions, or product shipments occur on this website. Checkout is intentionally unavailable in this concept phase.",
          "Adding items to the shopping bag or selecting optional replenishment intervals demonstrates storefront user experience only and does not create a binding purchase contract.",
        ],
      },
      {
        id: "product-information",
        heading: "3. Product information",
        paragraphs: [
          "All product names, container photography, ingredient outlines, serving suggestions, cautions, and educational journal essays on Ossaryn are illustrative examples designed to demonstrate clear nutrition communication.",
          "Nothing on this website constitutes medical, clinical, diagnostic, or personalized nutritional advice, nor does Ossaryn claim third-party certifications, laboratory verifications, customer reviews, or regulatory product approvals. Always consult a qualified healthcare professional or pharmacist before starting any real dietary supplement.",
        ],
      },
      {
        id: "pricing",
        heading: "4. Pricing",
        paragraphs: [
          "Sample Canadian dollar (CAD) figures displayed across the Shop, collection pages, product pages, wishlist, and shopping bag are illustrative placeholders created to demonstrate price sorting, subtotal calculations, and clean numeric formatting.",
          "In a future live storefront, confirmed retail prices, applicable provincial taxes, and shipping rates would be finalized and clearly itemized prior to order confirmation.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "5. Intellectual property",
        paragraphs: [
          "The Ossaryn brand concept, visual identity, editorial copy, layout architecture, and custom concept visuals presented on this site belong to the Ossaryn portfolio project.",
          "No content from this storefront may be republished or used commercially as an active health brand without appropriate authorization and independent legal compliance.",
        ],
      },
      {
        id: "limitation-of-liability",
        heading: "6. Limitation of liability",
        paragraphs: [
          "This portfolio concept website is provided on an 'as-is' demonstration basis without warranties of any kind, express or implied, regarding commercial availability, completeness, or fitness for any medical or purchasing purpose.",
          "Prior to commercial launch, jurisdiction-specific liability provisions and statutory consumer protections would be drafted by legal counsel.",
        ],
      },
      {
        id: "applicable-policies",
        heading: "7. Applicable policies",
        paragraphs: [
          "These draft Terms & Conditions sit alongside our illustrative Privacy Policy and Shipping & Returns guide. Together, they document the transparency standards, non-commercial boundaries, and customer-first workflows demonstrated throughout the Ossaryn storefront.",
        ],
        bullets: [
          "Privacy Policy: documents browser-local state handling and proposed live privacy safeguards.",
          "Shipping & Returns: outlines proposed order processing, delivery expectations, and return eligibility.",
          "Help & FAQ: provides plain-language answers across products, orders, shipping, returns, subscriptions, and accounts.",
        ],
      },
    ],
  },
  "shipping-returns": {
    slug: "shipping-returns",
    routePath: "/shipping-returns",
    title: "Shipping & Returns",
    shortTitle: "Shipping & Returns",
    kicker: "Illustrative policy model · Pending business confirmation",
    lastUpdated: "December 2026",
    summary:
      "Clearly labelled illustrative policy outlining how a live Ossaryn nutrition storefront would approach shipping transparency, order processing, return eligibility, refunds, and damaged parcels.",
    conceptDisclosure:
      "Illustrative policy content only: Because Ossaryn is currently a non-commercial portfolio storefront, checkout is disabled and no physical parcels are dispatched or returned. All timelines, fees, and procedures below are illustrative models subject to confirmation before commercial launch.",
    sections: [
      {
        id: "shipping-information",
        heading: "1. Shipping information",
        paragraphs: [
          "In a live commercial launch, Ossaryn would model transparent, tracked parcel delivery across Canada and select North American regions, displaying exact shipping rates and any complimentary delivery threshold directly inside the shopping bag prior to checkout.",
        ],
        bullets: [
          "Illustrative standard tracked shipping modeled for domestic parcels with zero hidden handling surcharges.",
          "Protective, recyclable paperboard inserts modeled for glass apothecary jars, droppers, and canisters.",
          "Tracking links would be sent via email immediately upon carrier handoff.",
        ],
      },
      {
        id: "delivery-expectations",
        heading: "2. Delivery expectations",
        paragraphs: [
          "Rather than relying on exaggerated overnight countdown promises, Ossaryn models realistic, region-aware transit ranges so customers can plan everyday replenishment calmly.",
        ],
        bullets: [
          "Illustrative major urban centers: estimated 2–5 business days after dispatch.",
          "Illustrative regional and remote destinations: estimated 5–9 business days after dispatch.",
          "Seasonal carrier delays or weather advisories would be communicated clearly on the storefront and in shipping emails.",
        ],
      },
      {
        id: "order-processing",
        heading: "3. Order processing",
        paragraphs: [
          "Under Ossaryn's proposed fulfillment standard, in-stock orders placed Monday through Friday would be packed and handed to carriers within 1–2 business days, excluding statutory holidays.",
          "Orders placed over a weekend would enter processing on the next business morning, with clear status updates reflected inside the Customer Account order history.",
        ],
      },
      {
        id: "return-eligibility",
        heading: "4. Return eligibility",
        paragraphs: [
          "Because nutrition products are consumables, food-safety standards require a clear, fair distinction between unopened returns and opened containers.",
        ],
        bullets: [
          "Illustrative return window: unopened items with intact tamper-evident seals within 30 calendar days of delivery.",
          "Items should be returned in protective packaging to prevent glass breakage during return transit.",
          "Opened or unsealed consumable products generally cannot be resold for safety reasons, except in cases of transit damage or fulfillment error.",
        ],
      },
      {
        id: "refund-process",
        heading: "5. Refund process",
        paragraphs: [
          "Once an eligible unopened return is received and inspected at our proposed fulfillment facility, a confirmation email would be sent and the refund issued back to the original payment method.",
        ],
        bullets: [
          "Illustrative warehouse inspection: 2–3 business days from return parcel arrival.",
          "Illustrative card or bank posting window: 3–7 business days depending on the issuing financial institution.",
          "Clear return shipping terms would be displayed upfront before any return label is generated.",
        ],
      },
      {
        id: "damaged-or-incorrect-orders",
        heading: "6. Damaged or incorrect orders",
        paragraphs: [
          "If a parcel arrives damaged, broken, missing an item, or containing an incorrect product in a live store, Ossaryn's customer support model prioritizes rapid resolution without making customers ship back broken glass.",
        ],
        bullets: [
          "Customers would contact support within 7 days of delivery with their order reference and a quick photo of the damaged parcel or item.",
          "Verified damaged or incorrect items would be promptly replaced or refunded at no additional shipping cost.",
          "To preview how support requests are structured today, visit our Contact page or browse the Help & FAQ.",
        ],
      },
    ],
  },
};

export const POLICY_LIST: PolicyDocument[] = [
  POLICY_DOCUMENTS["shipping-returns"],
  POLICY_DOCUMENTS["privacy-policy"],
  POLICY_DOCUMENTS.terms,
];
