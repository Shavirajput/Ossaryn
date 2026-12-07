import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";

import { HERO_MEDIA, JOURNAL_MEDIA } from "@/data/ossaryn";
import { MediaFrame } from "./media-frame";

type AuthLayoutProps = {
  breadcrumbLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  asideVariant?: "vessels" | "journal";
  asideHeading: string;
  asideBody: string;
  children: ReactNode;
};

export function AuthLayout({
  breadcrumbLabel,
  kicker,
  title,
  subtitle,
  asideVariant = "vessels",
  asideHeading,
  asideBody,
  children,
}: AuthLayoutProps) {
  const media = asideVariant === "journal" ? JOURNAL_MEDIA : HERO_MEDIA;

  return (
    <section aria-labelledby="auth-page-heading" className="section-spacing bg-background">
      <div className="page-container">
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
            {breadcrumbLabel}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14">
          {/* Editorial context & transparent security distinction */}
          <aside className="order-2 space-y-6 lg:order-1">
            <div className="overflow-hidden border border-border bg-stone-wash">
              <MediaFrame
                src={media.imageUrl}
                alt={media.imageAlt}
                fallbackTitle="Ossaryn studio still life"
                aspectClassName="aspect-[4/3]"
              />
            </div>

            <div className="border-t border-border pt-6">
              <p className="section-kicker mb-2">Ossaryn account concept</p>
              <h2 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                {asideHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{asideBody}</p>
            </div>

            <div className="border border-border bg-stone-wash/60 p-5">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-semibold tracking-wide text-ink">
                    Concept demonstration · Not production authentication
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    This frontend preview demonstrates validation, accessible forms, and account
                    navigation only. Passwords are never saved to browser storage or transmitted to
                    a server. A production storefront would enforce server-side password hashing,
                    rate limiting, and encrypted HttpOnly sessions.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Primary auth form panel */}
          <div className="order-1 border border-border bg-card p-6 sm:p-10 lg:order-2">
            <p className="section-kicker mb-3">{kicker}</p>
            <h1
              id="auth-page-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl"
            >
              {title}
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{subtitle}</p>

            <div className="mt-8 border-t border-border pt-7">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
