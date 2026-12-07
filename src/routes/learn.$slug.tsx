import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ArticlePage } from "@/components/ossaryn/article-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { Button } from "@/components/ui/button";
import { getJournalArticleBySlug } from "@/data/journal";

export const Route = createFileRoute("/learn/$slug")({
  head: ({ params }) => {
    const article = getJournalArticleBySlug(params.slug);
    if (!article) {
      return {
        meta: [
          { title: "Article Not Found | Ossaryn Education Hub" },
          {
            name: "description",
            content: "The requested Ossaryn journal guide could not be found.",
          },
        ],
      };
    }

    return {
      meta: [
        { title: `${article.title} | Ossaryn Journal` },
        {
          name: "description",
          content: article.excerpt,
        },
        { property: "og:title", content: `${article.title} | Ossaryn` },
        { property: "og:description", content: article.excerpt },
      ],
    };
  },
  component: LearnArticleRouteComponent,
});

function LearnArticleRouteComponent() {
  const { slug } = Route.useParams();
  const article = getJournalArticleBySlug(slug);

  if (!article) {
    return (
      <StorefrontShell>
        <section className="section-spacing bg-background">
          <div className="page-container max-w-2xl py-10 text-center">
            <p className="section-kicker mb-3">Education hub notice</p>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl">
              Journal guide not found.
            </h1>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              The article &ldquo;{slug}&rdquo; is not in the current Ossaryn Education Hub. Browse
              all available guides to continue reading.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                className="h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none"
              >
                <Link to="/learn">
                  <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to Education Hub</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
              >
                <Link to="/">Back to homepage</Link>
              </Button>
            </div>
          </div>
        </section>
      </StorefrontShell>
    );
  }

  return (
    <StorefrontShell>
      <ArticlePage article={article} />
    </StorefrontShell>
  );
}
