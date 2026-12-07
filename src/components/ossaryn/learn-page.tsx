import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";

import { useStorefront } from "@/context/storefront-context";
import { JOURNAL_ARTICLES, JOURNAL_TOPICS, type JournalTopicId } from "@/data/journal";
import { ALL_PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";
import { MediaFrame } from "./media-frame";
import { ProductCard } from "./product-card";

export function LearnPage() {
  const { addToCart } = useStorefront();
  const [activeTopic, setActiveTopic] = useState<JournalTopicId>("all");
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((article) => {
      if (activeTopic !== "all" && article.topicId !== activeTopic) return false;
      if (!normalized) return true;
      return (
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.kicker.toLowerCase().includes(normalized) ||
        article.authorRole.toLowerCase().includes(normalized) ||
        article.sections.some(
          (section) =>
            section.heading.toLowerCase().includes(normalized) ||
            section.body.toLowerCase().includes(normalized),
        )
      );
    });
  }, [activeTopic, query]);

  const relatedProducts = useMemo(() => ALL_PRODUCTS.slice(0, 3), []);

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <div className="bg-background">
      {/* Masthead & Search */}
      <section aria-labelledby="learn-page-heading" className="border-b border-border bg-ivory">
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
              Education Hub
            </span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="section-kicker mb-3">The Ossaryn journal</p>
              <h1
                id="learn-page-heading"
                className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
              >
                Practical guides for reading labels with clarity.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
                Calm, non-clinical notes on serving sizes, excipients, everyday consistency, and
                thoughtful purchasing. General educational illustration only—never medical advice.
              </p>
            </div>

            <div className="w-full max-w-md lg:justify-self-end">
              <label htmlFor="learn-search" className="sr-only">
                Search education guides
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="learn-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search guides (e.g., labels, capsules, replenishment)"
                  className="h-11 w-full rounded-sm border border-border bg-card pl-10 pr-4 text-sm text-ink placeholder:text-muted-foreground/75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topic filters, Featured Article & Guide Grid */}
      <section aria-label="Editorial guides" className="section-spacing bg-background">
        <div className="page-container">
          <div className="mb-10 flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter journal guides by topic"
              className="flex flex-wrap items-center gap-2"
            >
              {JOURNAL_TOPICS.map((topic) => {
                const selected = activeTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTopic(topic.id)}
                    className={cn(
                      "min-h-10 rounded-sm px-4 py-2 font-display text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-transparent text-muted-foreground hover:bg-stone-wash hover:text-ink",
                    )}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <p
              className="text-xs text-muted-foreground tabular-nums"
              aria-live="polite"
              aria-atomic="true"
            >
              Showing <span className="font-medium text-ink">{filteredArticles.length}</span>{" "}
              {filteredArticles.length === 1 ? "guide" : "guides"}
            </p>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="border border-border bg-card px-6 py-14 text-center">
              <p className="font-display text-lg font-semibold text-ink">
                No matching education guides found.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try adjusting your search keywords or returning to all journal categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTopic("all");
                  setQuery("");
                }}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-sm border border-border bg-background px-5 font-display text-xs font-medium text-ink transition-colors hover:bg-stone-wash"
              >
                Reset search and filters
              </button>
            </div>
          ) : (
            <>
              {featuredArticle && (
                <article className="mb-14 grid items-stretch gap-8 border border-border bg-card lg:grid-cols-[1.12fr_0.88fr]">
                  <Link
                    to="/learn/$slug"
                    params={{ slug: featuredArticle.slug }}
                    className="block overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <MediaFrame
                      src={featuredArticle.imageUrl}
                      alt={featuredArticle.imageAlt}
                      fallbackTitle={featuredArticle.title}
                      aspectClassName="aspect-[4/3] lg:h-full"
                      priority
                    />
                  </Link>

                  <div className="flex flex-col justify-between p-6 sm:p-10">
                    <div>
                      <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-earth">{featuredArticle.kicker}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.publishedDate}</span>
                      </p>
                      <h2 className="mt-4 text-balance font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                        <Link
                          to="/learn/$slug"
                          params={{ slug: featuredArticle.slug }}
                          className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                        >
                          {featuredArticle.title}
                        </Link>
                      </h2>
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">
                        {featuredArticle.excerpt}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium text-ink">{featuredArticle.authorName}</span> ·{" "}
                        {featuredArticle.authorRole}
                      </p>
                      <Link
                        to="/learn/$slug"
                        params={{ slug: featuredArticle.slug }}
                        className="inline-flex min-h-10 items-center gap-2 font-display text-sm font-semibold text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:decoration-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <span>Read full guide</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {remainingArticles.length > 0 && (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {remainingArticles.map((article) => (
                    <article
                      key={article.id}
                      className="group flex flex-col border border-border bg-card transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <Link
                        to="/learn/$slug"
                        params={{ slug: article.slug }}
                        className="block overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <MediaFrame
                          src={article.imageUrl}
                          alt={article.imageAlt}
                          fallbackTitle={article.title}
                          aspectClassName="aspect-[4/3]"
                          imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col p-6">
                        <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="text-earth">{article.kicker}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.publishedDate}</span>
                        </p>

                        <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink">
                          <Link
                            to="/learn/$slug"
                            params={{ slug: article.slug }}
                            className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                          {article.excerpt}
                        </p>

                        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                          <p className="truncate text-xs text-muted-foreground">
                            {article.authorName}
                          </p>
                          <Link
                            to="/learn/$slug"
                            params={{ slug: article.slug }}
                            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 font-display text-xs font-semibold text-forest transition-colors hover:text-ink"
                          >
                            <span>Read guide</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Editorial disclaimer & cross-links */}
          <div className="mt-16 grid gap-6 border border-border bg-stone-wash/65 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="font-display text-sm font-semibold text-ink">
                Editorial note &amp; non-clinical boundaries
              </p>
              <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                Every guide in the Ossaryn Education Hub is written to demonstrate accessible label
                literacy and restrained nutrition communication. Content is illustrative only and
                does not replace guidance from a qualified healthcare professional.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <Link
                to="/faq"
                className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest hover:text-ink"
              >
                <span>Browse Help &amp; FAQ</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-muted-foreground hover:text-ink"
              >
                <span>About Ossaryn</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Concept Products */}
      <section
        aria-labelledby="learn-related-products-heading"
        className="section-spacing border-t border-border bg-card"
      >
        <div className="page-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker mb-2">Related concept formats</p>
              <h2
                id="learn-related-products-heading"
                className="font-display text-2xl font-semibold text-ink sm:text-3xl"
              >
                Explore the labels discussed in our guides.
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest hover:text-ink"
            >
              <span>Shop all concepts</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(item) => addToCart(item, "one-time", 1)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
