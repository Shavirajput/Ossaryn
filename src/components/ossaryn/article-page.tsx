import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { useStorefront } from "@/context/storefront-context";
import { getRelatedJournalArticles, type JournalArticle } from "@/data/journal";
import { getProductBySlug, type Product } from "@/data/products";
import { MediaFrame } from "./media-frame";
import { ProductCard } from "./product-card";

type ArticlePageProps = {
  article: JournalArticle;
};

export function ArticlePage({ article }: ArticlePageProps) {
  const { addToCart } = useStorefront();
  const relatedArticles = getRelatedJournalArticles(article.slug, 3);
  const relatedProducts = article.relatedProductSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is Product => Boolean(item));

  return (
    <div className="bg-background">
      {/* Breadcrumb & Article Header */}
      <article>
        <header className="border-b border-border bg-ivory">
          <div className="page-container py-10 sm:py-14">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
            >
              <Link
                to="/"
                className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                to="/learn"
                className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
              >
                Education Hub
              </Link>
              <span aria-hidden="true">/</span>
              <span className="truncate text-ink" aria-current="page">
                {article.title}
              </span>
            </nav>

            <div className="max-w-3xl">
              <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-earth">{article.kicker}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedDate}</span>
              </p>

              <h1 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
                {article.title}
              </h1>

              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                {article.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-5 text-xs text-muted-foreground">
                <span>
                  By <span className="font-medium text-ink">{article.authorName}</span> (
                  {article.authorRole})
                </span>
                <span aria-hidden="true">·</span>
                <span>Published {article.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>Illustrative editorial guide</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Visual + Two-Column TOC & Long-Form Reader */}
        <div className="section-spacing bg-background">
          <div className="page-container">
            <figure className="mb-12 overflow-hidden border border-border bg-stone-wash">
              <MediaFrame
                src={article.imageUrl}
                alt={article.imageAlt}
                fallbackTitle={article.title}
                aspectClassName="aspect-[16/9]"
                priority
              />
            </figure>

            <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-14">
              {/* Sticky Table of Contents Sidebar */}
              <aside className="space-y-6 lg:sticky lg:top-24">
                <div>
                  <p className="font-display text-xs font-semibold tracking-wide text-earth">
                    Table of contents
                  </p>
                  <nav aria-label="Table of contents" className="mt-3 border-t border-border pt-3">
                    <ol className="space-y-2.5 text-xs">
                      <li>
                        <a
                          href="#key-takeaways"
                          className="block py-0.5 text-muted-foreground transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                        >
                          Key takeaways
                        </a>
                      </li>
                      {article.sections.map((section, index) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="flex items-start gap-2 py-0.5 text-muted-foreground transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                          >
                            <span className="font-display font-medium tabular-nums text-earth">
                              0{index + 1}
                            </span>
                            <span>{section.heading}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>

                <div className="border-t border-border pt-4">
                  <Link
                    to="/learn"
                    className="inline-flex min-h-10 items-center gap-2 font-display text-xs font-medium text-forest transition-colors hover:text-ink"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to Education Hub</span>
                  </Link>
                </div>
              </aside>

              {/* Main Essay Column */}
              <div className="max-w-3xl">
                {/* Key takeaways panel */}
                <section
                  id="key-takeaways"
                  className="mb-10 scroll-mt-24 border border-border bg-card p-6 sm:p-8"
                >
                  <p className="section-kicker mb-2">Key takeaways</p>
                  <ul className="mt-4 space-y-3">
                    {article.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-6 text-ink/90"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Essay sections */}
                <div className="space-y-10">
                  {article.sections.map((section, index) => (
                    <section key={section.id} id={section.id} className="scroll-mt-24">
                      <p className="font-display text-xs font-semibold tabular-nums text-earth">
                        0{index + 1}
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-ink">
                        {section.heading}
                      </h2>
                      <p className="mt-3 text-base leading-8 text-muted-foreground">
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>

                <div className="mt-12 border border-border bg-stone-wash/65 p-5 text-xs leading-6 text-muted-foreground">
                  This essay is part of the Ossaryn portfolio concept and is provided strictly for
                  general educational illustration. It is not medical, nutritional, or regulatory
                  advice.
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <Link
                    to="/learn"
                    className="inline-flex min-h-10 items-center gap-2 font-display text-xs font-medium text-forest transition-colors hover:text-ink"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to Education Hub</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related concept products */}
      {relatedProducts.length > 0 && (
        <section className="section-spacing border-t border-border bg-card">
          <div className="page-container">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="section-kicker mb-2">Referenced concept formats</p>
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  See these label principles in practice.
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
      )}

      {/* Companion guides */}
      {relatedArticles.length > 0 && (
        <section className="section-spacing border-t border-border bg-background">
          <div className="page-container">
            <p className="section-kicker mb-2">Continue reading</p>
            <h2 className="mb-8 font-display text-2xl font-semibold text-ink">
              More guides from the Ossaryn journal.
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedArticles.map((companion) => (
                <Link
                  key={companion.id}
                  to="/learn/$slug"
                  params={{ slug: companion.slug }}
                  className="group flex flex-col justify-between border border-border bg-card p-6 transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-earth">{companion.kicker}</span> · {companion.readTime}{" "}
                      · {companion.publishedDate}
                    </p>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink group-hover:text-forest">
                      {companion.title}
                    </h3>
                  </div>
                  <p className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-medium text-forest">
                    <span>Read guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
