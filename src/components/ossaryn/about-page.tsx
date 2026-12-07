import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HERO_MEDIA, JOURNAL_MEDIA, PHILOSOPHY_PILLARS } from "@/data/ossaryn";
import { MediaFrame } from "./media-frame";

const PURPOSE_MISSION_VISION = [
  {
    label: "Purpose",
    heading: "Bring calm clarity back to everyday nutrition.",
    body: "We exist to show that nutrition retail can inform rather than overwhelm—replacing sensational promises with readable labels and measured everyday guidance.",
  },
  {
    label: "Mission",
    heading: "Design transparent, accessible wellness routines.",
    body: "Present serving context, full ingredient naming, excipients, allergens, and cautions openly so shoppers can make grounded choices alongside qualified care.",
  },
  {
    label: "Vision",
    heading: "A quieter standard for trustworthy wellness commerce.",
    body: "An industry where restraint, plain-English documentation, and customer-controlled purchasing are treated as baseline expectations rather than rare exceptions.",
  },
];

const CORE_VALUES = [
  {
    number: "01",
    title: "Plain-English Clarity",
    description:
      "Every ingredient, serving size, and storage direction is written to be understood quickly without needing a formulation dictionary.",
  },
  {
    number: "02",
    title: "Measured Restraint",
    description:
      "We reject miracle language, fear-based wellness marketing, synthetic urgency timers, and crowded multi-bottle regimens.",
  },
  {
    number: "03",
    title: "Documented Accountability",
    description:
      "Honest boundaries matter: illustrative concepts are labelled plainly, and no clinical outcomes, certifications, or reviews are ever fabricated.",
  },
  {
    number: "04",
    title: "Customer Respect",
    description:
      "One-time purchase stays selected by default, policies remain readable, and optional replenishment never locks anyone in.",
  },
];

const QUALITY_STAGES = [
  {
    step: "01",
    title: "Plain-language intent",
    detail:
      "Every concept begins by defining the everyday context in ordinary English—stating who an item is modeled for and what it does not claim to do.",
  },
  {
    step: "02",
    title: "Ingredient & format visibility",
    detail:
      "Active components, capsule shells, carriers, and excipients are organized side-by-side without hiding behind proprietary blends.",
  },
  {
    step: "03",
    title: "Proposed lot documentation",
    detail:
      "A live release would retain lot-level identity, purity, and stability records aligned with local market rules before any batch ships.",
  },
  {
    step: "04",
    title: "Respectful purchasing",
    detail:
      "One-time purchase remains the default everywhere, paired with readable cautions and zero artificial urgency banners.",
  },
];

const RESPONSIBLE_NUTRITION_PRINCIPLES = [
  {
    title: "Food, rest, and movement come first",
    detail:
      "Supplements are never positioned as replacements for varied meals, hydration, steady sleep, or everyday physical movement.",
  },
  {
    title: "Smaller, sustainable routines",
    detail:
      "Rather than encouraging oversized stacks, our catalog emphasizes simple, clearly differentiated formats that fit realistically into daily life.",
  },
  {
    title: "Clinician & pharmacist partnership",
    detail:
      "Individual health decisions belong with qualified healthcare professionals. Clear, complete labels exist so customers can share full ingredient details easily.",
  },
];

const HONEST_BOUNDARIES = [
  "No fabricated clinical trials, miracle outcomes, or before-and-after health claims.",
  "No invented third-party seals, laboratory certificates, or regulatory approval badges.",
  "No synthetic customer reviews, inflated star ratings, or countdown pressure timers.",
  "No pre-selected subscriptions or hidden checkout add-ons.",
];

export function AboutPage() {
  return (
    <div className="bg-background">
      {/* 1. Brand Introduction */}
      <section aria-labelledby="about-page-heading" className="border-b border-border bg-ivory">
        <div className="page-container py-10 sm:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              to="/"
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              About Ossaryn
            </span>
          </nav>

          <div className="grid items-stretch gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="flex flex-col justify-between">
              <div>
                <p className="section-kicker mb-3">Brand story &amp; introduction</p>
                <h1
                  id="about-page-heading"
                  className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
                >
                  A calmer standard for everyday nutrition storefronts.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
                  Ossaryn began as a design and editorial question: what does a modern nutrition and
                  wellness brand look like when hype, fear-based messaging, and opaque labels are
                  stripped away?
                </p>
                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                  Created as a fictional premium-accessible brand concept, Ossaryn pairs quiet
                  botanical aesthetics with structured ingredient visibility, calm education, and
                  customer-first purchasing conventions.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                <Button
                  asChild
                  className="h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none whitespace-nowrap"
                >
                  <Link to="/shop">
                    <span>Explore the catalog</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
                >
                  <Link to="/learn">Visit Education Hub</Link>
                </Button>
              </div>
            </div>

            <figure className="flex flex-col">
              <MediaFrame
                src={HERO_MEDIA.imageUrl}
                alt={HERO_MEDIA.imageAlt}
                fallbackTitle="Ossaryn Studio Concept"
                aspectClassName="aspect-[4/3] lg:h-full"
                priority
              />
              <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>Unbranded concept vessels · Natural stone palette</span>
                <span className="hidden sm:inline">Illustrative brand concept</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Purpose, Mission & Vision */}
      <section aria-labelledby="about-purpose-heading" className="section-spacing bg-card">
        <div className="page-container">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker mb-3">Purpose, mission &amp; vision</p>
            <h2
              id="about-purpose-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
            >
              Built around clarity, not noise.
            </h2>
          </div>

          <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-10">
            {PURPOSE_MISSION_VISION.map((item) => (
              <div key={item.label} className="space-y-3">
                <p className="font-display text-xs font-semibold tracking-wide text-earth">
                  {item.label}
                </p>
                <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                  {item.heading}
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Brand Philosophy & Core Values */}
      <section
        aria-labelledby="about-values-heading"
        className="section-spacing border-t border-border bg-background"
      >
        <div className="page-container">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="section-kicker mb-3">Brand philosophy &amp; core values</p>
              <h2
                id="about-values-heading"
                className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
              >
                Four values behind every page and product template.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-muted-foreground lg:justify-self-end">
              From editorial guides to optional replenishment previews, every Ossaryn surface is
              shaped to respect your attention, budget, and everyday habits.
            </p>
          </div>

          <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value) => (
              <div
                key={value.number}
                className="border-b border-border py-7 sm:px-6 sm:odd:border-r lg:border-r lg:last:border-r-0"
              >
                <span className="font-display text-xs font-semibold tabular-nums text-earth">
                  {value.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{value.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.number}>
                <p className="font-display text-xs font-semibold text-forest">{pillar.title}</p>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quality & Transparency Approach */}
      <section
        aria-labelledby="about-workflow-heading"
        className="section-spacing border-t border-border bg-card"
      >
        <div className="page-container">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-6">
              <MediaFrame
                src={JOURNAL_MEDIA.imageUrl}
                alt={JOURNAL_MEDIA.imageAlt}
                fallbackTitle="Ossaryn Editorial Process"
                aspectClassName="aspect-[4/3]"
              />
              <div className="border border-border bg-stone-wash/60 p-6">
                <p className="section-kicker mb-2">Portfolio transparency note</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  Ossaryn is a fictional nutrition and wellness brand concept created to demonstrate
                  modern multi-page e-commerce craft. Nothing on this site is for sale, and no real
                  formulas, certifications, or regulatory approvals exist.
                </p>
                <div className="mt-4">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                  >
                    <span>Contact the concept studio</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <p className="section-kicker mb-3">Quality &amp; transparency approach</p>
              <h2
                id="about-workflow-heading"
                className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink"
              >
                How a live Ossaryn line would be documented.
              </h2>

              <ol className="mt-8 divide-y divide-border border-y border-border">
                {QUALITY_STAGES.map((stage) => (
                  <li
                    key={stage.step}
                    className="grid gap-3 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)]"
                  >
                    <span className="font-display text-sm font-semibold tabular-nums text-earth">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                        {stage.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Responsible Nutrition Philosophy */}
      <section
        aria-labelledby="about-responsible-heading"
        className="section-spacing border-t border-border bg-background"
      >
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p className="section-kicker mb-3">Responsible nutrition philosophy</p>
              <h2
                id="about-responsible-heading"
                className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
              >
                Everyday basics always outweigh quick fixes.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                Honest wellness communication keeps supplements in perspective. Our educational
                guides and product layouts are structured to encourage steady everyday habits and
                open conversations with qualified healthcare providers.
              </p>

              <div className="mt-8 divide-y divide-border border-y border-border">
                {RESPONSIBLE_NUTRITION_PRINCIPLES.map((item) => (
                  <div key={item.title} className="py-5">
                    <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-border bg-card p-6 sm:p-8">
              <p className="section-kicker mb-2">Editorial restraint</p>
              <h3 className="font-display text-xl font-semibold text-ink">
                What we intentionally leave out
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Trust is built as much by what a nutrition brand refuses to claim as by what it
                publishes.
              </p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {HONEST_BOUNDARIES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-ink/90">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop CTA Band */}
      <section
        aria-labelledby="about-shop-cta-heading"
        className="bg-primary text-primary-foreground"
      >
        <div className="page-container py-14 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_auto] lg:items-center">
            <div>
              <p className="font-display text-xs font-semibold tracking-wide text-sunbeam">
                Explore the range
              </p>
              <h2
                id="about-shop-cta-heading"
                className="mt-2 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-4xl"
              >
                See transparent label layouts across our illustrative catalog.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-primary-foreground/80">
                Inspect Daily Foundations, Active Living, and Targeted Wellness concepts—each with
                open ingredient notes, usage cautions, and sample CAD pricing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-sm bg-sunbeam px-6 font-display text-sm font-semibold text-forest shadow-none hover:bg-sunbeam/90 whitespace-nowrap"
              >
                <Link to="/shop">
                  <span>Shop the collection</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-sm border-primary-foreground/30 bg-transparent px-6 font-display text-sm font-medium text-primary-foreground shadow-none hover:bg-primary-foreground/10 hover:text-primary-foreground whitespace-nowrap"
              >
                <Link to="/learn">Read Education Hub</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
