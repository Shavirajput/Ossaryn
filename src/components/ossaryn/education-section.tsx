import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { JOURNAL_ARTICLES, JOURNAL_MEDIA, type JournalArticle } from "@/data/ossaryn";
import { MediaFrame } from "./media-frame";

export function EducationSection() {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const leadArticle = JOURNAL_ARTICLES[0];
  const secondaryArticles = JOURNAL_ARTICLES.slice(1);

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
                <button
                  type="button"
                  onClick={() => setSelectedArticle(leadArticle)}
                  className="mt-5 inline-flex min-h-10 items-center gap-2 font-display text-sm font-semibold text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:decoration-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Read concept guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            )}

            <div className="mt-8 divide-y divide-border border-y border-border">
              {secondaryArticles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedArticle(article)}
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
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Sheet
        open={selectedArticle !== null}
        onOpenChange={(open) => !open && setSelectedArticle(null)}
      >
        <SheetContent
          side="right"
          className="w-full max-w-lg border-l border-border bg-background p-0 sm:max-w-lg"
        >
          {selectedArticle && (
            <div className="flex h-full flex-col">
              <SheetHeader className="border-b border-border px-6 py-5 pr-14 text-left">
                <p className="text-xs text-earth">
                  {selectedArticle.kicker} · {selectedArticle.readTime}
                </p>
                <SheetTitle className="mt-1 text-balance font-display text-2xl font-semibold leading-snug text-ink">
                  {selectedArticle.title}
                </SheetTitle>
                <SheetDescription className="text-xs text-muted-foreground">
                  Ossaryn editorial concept guide
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                <p className="text-sm leading-7 text-ink">{selectedArticle.excerpt}</p>

                <div className="mt-6 space-y-6 border-t border-border pt-6">
                  {selectedArticle.sections.map((section) => (
                    <div key={section.heading}>
                      <h3 className="font-display text-base font-semibold text-ink">
                        {section.heading}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{section.body}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-8 border border-border bg-stone-wash/70 p-4 text-xs leading-5 text-muted-foreground">
                  This article is part of the Ossaryn portfolio concept and is intended for general
                  educational illustration only. It does not constitute medical, nutritional, or
                  regulatory advice.
                </p>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </section>
  );
}
