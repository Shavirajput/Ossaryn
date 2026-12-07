import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type FaqCategoryId =
  "all" | "products" | "orders" | "shipping" | "returns" | "subscriptions" | "accounts";

type HelpFaqEntry = {
  id: string;
  category: Exclude<FaqCategoryId, "all">;
  categoryLabel: string;
  question: string;
  answer: string;
};

const FAQ_CATEGORIES: { id: FaqCategoryId; label: string }[] = [
  { id: "all", label: "All questions" },
  { id: "products", label: "Products and ingredients" },
  { id: "orders", label: "Orders and payments" },
  { id: "shipping", label: "Shipping and delivery" },
  { id: "returns", label: "Returns and refunds" },
  { id: "subscriptions", label: "Subscriptions" },
  { id: "accounts", label: "Customer accounts" },
];

const HELP_FAQS: HelpFaqEntry[] = [
  {
    id: "products-ingredients",
    category: "products",
    categoryLabel: "Products and ingredients",
    question: "Why do product pages show illustrative ingredient outlines instead of exact doses?",
    answer:
      "Ossaryn is a fictional portfolio brand concept. Rather than fabricating unverified milligram amounts or clinical claims, each product page demonstrates the exact transparent layout—active naming, capsule or powder delivery format, excipients, allergens, and cautions—that a real release would publish openly.",
  },
  {
    id: "products-allergens",
    category: "products",
    categoryLabel: "Products and ingredients",
    question: "How does Ossaryn present allergen disclosures and medical cautions?",
    answer:
      "Every product detail view includes inspectable Ingredient & Allergen and Usage & Cautions tabs in readable HTML text. Nothing on Ossaryn is medical advice or carry invented certifications; always consult a qualified healthcare professional or pharmacist before starting any real supplement.",
  },
  {
    id: "orders-checkout",
    category: "orders",
    categoryLabel: "Orders and payments",
    question: "Can I purchase products or submit a payment on this website?",
    answer:
      "No. Ossaryn is a non-transactional portfolio storefront demonstrating e-commerce user flows. You can add items to the concept shopping bag, adjust quantities, and preview live CAD subtotals, while real checkout and payment collection remain intentionally disabled.",
  },
  {
    id: "orders-bag-sync",
    category: "orders",
    categoryLabel: "Orders and payments",
    question: "Does my concept shopping bag stay synced across pages and sign-in?",
    answer:
      "Yes. Your shopping bag persists locally as you navigate across the homepage, Shop, collection pages, product pages, the full Shopping Bag page (/cart), and authentication transitions without losing items or subtotals.",
  },
  {
    id: "shipping-delivery-windows",
    category: "shipping",
    categoryLabel: "Shipping and delivery",
    question: "What are the expected shipping regions and delivery windows?",
    answer:
      "Because this is a concept storefront, no physical parcels are dispatched today. Our illustrative Shipping & Returns policy models tracked Canadian parcel delivery with realistic 2–5 business day urban transit and 5–9 business day regional estimates after 1–2 business days of processing.",
  },
  {
    id: "shipping-packaging",
    category: "shipping",
    categoryLabel: "Shipping and delivery",
    question: "How would glass jars and powder canisters be protected in transit?",
    answer:
      "Under our illustrative fulfillment model, apothecary glass jars, droppers, and canisters would ship with protective recyclable paperboard inserts and carrier tracking emailed upon handoff.",
  },
  {
    id: "returns-eligibility",
    category: "returns",
    categoryLabel: "Returns and refunds",
    question: "What is the proposed return eligibility policy for consumable nutrition items?",
    answer:
      "Our illustrative Shipping & Returns guide models a 30-calendar-day return window for unopened items with intact tamper-evident seals. For safety reasons, opened consumable products are generally non-returnable unless damaged or sent in error.",
  },
  {
    id: "returns-damaged",
    category: "returns",
    categoryLabel: "Returns and refunds",
    question: "How are refunds and damaged or incorrect orders modeled?",
    answer:
      "Eligible returns in our policy model are inspected within 2–3 business days and refunded back to the original payment method. If an order arrives damaged or incorrect in a live store, support would replace or refund the item promptly without asking customers to ship back broken glass.",
  },
  {
    id: "subscriptions-billing",
    category: "subscriptions",
    categoryLabel: "Subscriptions",
    question: "Is recurring billing enabled if I preview a 30-, 45-, or 60-day cadence?",
    answer:
      "No. One-time purchase is always selected by default on Ossaryn, and optional replenishment cadences are purely visual storefront previews with zero recurring charges.",
  },
  {
    id: "subscriptions-control",
    category: "subscriptions",
    categoryLabel: "Subscriptions",
    question: "How would customers pause, skip, or cancel replenishment in a live store?",
    answer:
      "Ossaryn's customer-first subscription model specifies advance reminder emails before renewal and one-click skip, reschedule, or cancel actions directly inside the Customer Account dashboard—with no retention barriers.",
  },
  {
    id: "accounts-passwords",
    category: "accounts",
    categoryLabel: "Customer accounts",
    question: "Are passwords stored when I test Sign In, Registration, or Password Recovery?",
    answer:
      "Never. Demo authentication validates inputs locally in the browser and immediately discards passwords—they are never written to localStorage, sessionStorage, cookies, or transmitted anywhere.",
  },
  {
    id: "accounts-wishlist",
    category: "accounts",
    categoryLabel: "Customer accounts",
    question: "Can I manage saved addresses and my Wishlist in the Customer Account?",
    answer:
      "Yes. You can save and remove wishlist items from any product card or detail page right away, view them on /wishlist or inside /account, and test local profile and shipping address management inside the demo Customer Account dashboard.",
  },
];

export function FaqPage() {
  const [category, setCategory] = useState<FaqCategoryId>("all");
  const [query, setQuery] = useState("");

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELP_FAQS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="bg-background">
      {/* Header & Search */}
      <section aria-labelledby="faq-page-heading" className="border-b border-border bg-ivory">
        <div className="page-container py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              to="/"
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              Help &amp; FAQ
            </span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="section-kicker mb-3">Help center</p>
              <h1
                id="faq-page-heading"
                className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
              >
                Clear answers, without fine print.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
                Search questions across products and ingredients, orders, shipping, returns,
                optional subscriptions, and customer accounts.
              </p>
            </div>

            <div className="w-full max-w-md lg:justify-self-end">
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions (e.g., passwords, shipping, returns)"
                  className="h-11 w-full rounded-sm border border-border bg-card pl-10 pr-4 text-sm text-ink placeholder:text-muted-foreground/75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs + Searchable Accordion */}
      <section className="section-spacing bg-background">
        <div className="page-container">
          <div className="mb-10 flex flex-col gap-4 border-b border-border pb-5">
            <div
              role="group"
              aria-label="Filter FAQ by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FAQ_CATEGORIES.map((cat) => {
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      "min-h-10 rounded-sm px-4 py-2 font-display text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-transparent text-muted-foreground hover:bg-stone-wash hover:text-ink",
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <p
              className="text-xs text-muted-foreground tabular-nums"
              aria-live="polite"
              aria-atomic="true"
            >
              Showing <span className="font-medium text-ink">{filteredFaqs.length}</span>{" "}
              {filteredFaqs.length === 1 ? "question" : "questions"}
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
            <div>
              {filteredFaqs.length === 0 ? (
                <div className="border border-border bg-card p-8 text-center">
                  <p className="font-display text-base font-semibold text-ink">
                    No matching questions found.
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Try clearing your search term or switching back to all questions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory("all");
                      setQuery("");
                    }}
                    className="mt-4 font-display text-xs font-medium text-forest underline underline-offset-4"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <Accordion type="single" collapsible className="border-t border-border">
                  {filteredFaqs.map((item) => (
                    <AccordionItem key={item.id} value={item.id} className="border-border">
                      <AccordionTrigger className="py-5 text-left hover:no-underline">
                        <div>
                          <p className="text-xs font-normal text-earth">{item.categoryLabel}</p>
                          <span className="mt-1 block font-display text-base font-medium text-ink">
                            {item.question}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-sm leading-7 text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </div>

            <aside className="space-y-5 border border-border bg-card p-6 lg:sticky lg:top-24">
              <p className="section-kicker">Still need clarity?</p>
              <h2 className="font-display text-xl font-semibold text-ink">
                Explore support &amp; policies
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                Inspect our dedicated contact workflow or read the full draft policy documents.
              </p>

              <ul className="divide-y divide-border border-t border-border pt-2 text-sm">
                <li>
                  <Link
                    to="/contact"
                    className="flex min-h-11 items-center justify-between py-2.5 font-display text-xs font-medium text-ink hover:text-forest"
                  >
                    <span>Contact Ossaryn</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shipping-returns"
                    className="flex min-h-11 items-center justify-between py-2.5 font-display text-xs font-medium text-ink hover:text-forest"
                  >
                    <span>Shipping &amp; Returns</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy-policy"
                    className="flex min-h-11 items-center justify-between py-2.5 font-display text-xs font-medium text-ink hover:text-forest"
                  >
                    <span>Privacy Policy</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="flex min-h-11 items-center justify-between py-2.5 font-display text-xs font-medium text-ink hover:text-forest"
                  >
                    <span>Terms &amp; Conditions</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
