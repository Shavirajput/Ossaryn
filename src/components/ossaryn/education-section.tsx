import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { JOURNAL_ARTICLES, JOURNAL_MEDIA } from "@/data/ossaryn";
import { MediaFrame } from "./media-frame";

export function EducationSection() {
  const leadArticle = JOURNAL_ARTICLES[0];
  const secondaryArticles = JOURNAL_ARTICLES.slice(1, 3);

  return (
    <section
      id="learn"
      aria-labelledby="education-heading"
      className="section-spacing border-y border-border bg-stone-wash"
    >
      <div className="page-container">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="section-kicker mb-3">The Ossaryn journal · concept preview</p>
            <h2
              id="education-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
            >
              Practical notes for reading a label.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground sm:text-right">
            Educational concept guides written in plain language—not medical advice or clinical
            claims.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <figure className="flex min-w-0 flex-col">
            <MediaFrame
              src={JOURNAL_MEDIA.imageUrl}
              alt={JOURNAL_MEDIA.imageAlt}
              fallbackTitle="The Ossaryn Journal"
              aspectClassName="aspect-[4/3] lg:h-full"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              {JOURNAL_MEDIA.caption}
            </figcaption>
          </figure>

          <div className="flex flex-col justify-between">
            {leadArticle && (
              <article className="border-t border-border pt-6">
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="text-earth">{leadArticle.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readTime}</span>
                </p>
                <h3 className="mt-3 text-balance font-display text-2xl font-semibold leading-snug text-ink">
                  {leadArticle.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {leadArticle.excerpt}
                </p>
                <Link
                  to="/learn/$slug"
                  params={{ slug: leadArticle.slug }}
                  className="mt-5 inline-flex min-h-10 items-center gap-2 font-display text-sm font-semibold text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:decoration-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Read concept guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            )}

            <div className="mt-8 divide-y divide-border border-y border-border">
              {secondaryArticles.map((article) => (
                <Link
                  key={article.id}
                  to="/learn/$slug"
                  params={{ slug: article.slug }}
                  className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="text-earth">{article.kicker}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-ink group-hover:text-forest">
                      {article.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            <div className="mt-5">
              <Link
                to="/learn"
                className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
              >
                <span>Visit full Education Hub</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
