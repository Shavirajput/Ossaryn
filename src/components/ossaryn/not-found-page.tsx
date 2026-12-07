import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OssarynLogo } from "./ossaryn-logo";

const HELPFUL_DESTINATIONS = [
  {
    to: "/collections/daily-foundations" as const,
    kicker: "Collection",
    label: "Daily Foundations",
    note: "Morning capsules and whole-plant fibre concepts.",
  },
  {
    to: "/learn" as const,
    kicker: "Journal",
    label: "Education Hub",
    note: "Plain-language guides on reading nutrition labels.",
  },
  {
    to: "/faq" as const,
    kicker: "Support",
    label: "Help & FAQ",
    note: "Answers across products, orders, shipping, and accounts.",
  },
  {
    to: "/contact" as const,
    kicker: "Inquiries",
    label: "Contact Ossaryn",
    note: "Preview our studio support details and message form.",
  },
];

export function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-heading" className="bg-background">
      <div className="border-b border-border bg-ivory">
        <div className="page-container py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-6 inline-flex text-forest">
              <OssarynLogo />
            </div>
            <p className="section-kicker mb-3">404 · Page not found</p>
            <h1
              id="not-found-heading"
              className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            >
              We couldn&apos;t find the page you were looking for.
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted-foreground">
              The address may have been mistyped or moved within the storefront. Return to the
              homepage, continue browsing our concept catalog, or jump directly to a section below.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none whitespace-nowrap"
              >
                <Link to="/">Return home</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-sm border-border bg-card px-6 font-display text-sm font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
              >
                <Link to="/shop">
                  <span>Continue shopping</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="section-spacing bg-background">
        <div className="page-container">
          <p className="section-kicker mb-2">Helpful navigation</p>
          <h2 className="mb-8 font-display text-2xl font-semibold text-ink">
            Continue exploring Ossaryn.
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HELPFUL_DESTINATIONS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between border border-border bg-card p-6 transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <div>
                  <p className="text-xs text-earth">{item.kicker}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-forest">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.note}</p>
                </div>
                <p className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-medium text-forest">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
