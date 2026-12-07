import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { POLICY_LIST, type PolicyDocument } from "@/data/policies";
import { cn } from "@/lib/utils";

type PolicyPageProps = {
  policy: PolicyDocument;
};

export function PolicyPage({ policy }: PolicyPageProps) {
  return (
    <div className="bg-background">
      <section aria-labelledby="policy-page-heading" className="border-b border-border bg-ivory">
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
              {policy.shortTitle}
            </span>
          </nav>

          <p className="section-kicker mb-3">
            {policy.kicker} · Updated {policy.lastUpdated}
          </p>
          <h1
            id="policy-page-heading"
            className="max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
          >
            {policy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">{policy.summary}</p>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-14">
            {/* Sidebar TOC & Policy switcher */}
            <aside className="space-y-8 lg:sticky lg:top-24">
              <div>
                <p className="font-display text-xs font-semibold tracking-wide text-earth">
                  On this page
                </p>
                <ul className="mt-3 space-y-2 border-t border-border pt-3 text-xs">
                  {policy.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block py-1 text-muted-foreground transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-display text-xs font-semibold tracking-wide text-earth">
                  Policy pages
                </p>
                <nav
                  aria-label="Legal and policy navigation"
                  className="mt-3 grid gap-1 border-t border-border pt-3"
                >
                  {POLICY_LIST.map((item) => {
                    const active = item.slug === policy.slug;
                    return (
                      <Link
                        key={item.slug}
                        to={item.routePath}
                        className={cn(
                          "flex min-h-10 items-center rounded-sm px-3 font-display text-xs font-medium transition-colors",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-stone-wash hover:text-ink",
                        )}
                      >
                        {item.shortTitle}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Long-form policy reader */}
            <article className="max-w-3xl space-y-8">
              <div className="border border-border bg-stone-wash/65 p-5 text-xs leading-6 text-ink/90">
                {policy.conceptDisclosure}
              </div>

              <div className="divide-y divide-border border-y border-border">
                {policy.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24 py-7">
                    <h2 className="font-display text-xl font-semibold text-ink">
                      {section.heading}
                    </h2>
                    <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-6 text-ink/90"
                          >
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-forest"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border border-border bg-card p-6">
                <div>
                  <p className="font-display text-sm font-semibold text-ink">
                    Have a question about this policy?
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Browse our FAQ or preview the studio contact form.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/faq"
                    className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink"
                  >
                    <span>Help &amp; FAQ</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-muted-foreground transition-colors hover:text-ink"
                  >
                    <span>Contact studio</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
