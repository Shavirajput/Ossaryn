import { Link } from "@tanstack/react-router";

import { OssarynLogo } from "./ossaryn-logo";

type SiteFooterProps = {
  onOpenAccount: () => void;
  onOpenCart: () => void;
};

export function SiteFooter({ onOpenAccount, onOpenCart }: SiteFooterProps) {
  return (
    <footer id="project-note" className="bg-primary text-primary-foreground">
      <div className="page-container py-14 sm:py-16">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.75fr_0.75fr_1.1fr]">
          <div className="max-w-sm">
            <Link
              to="/"
              aria-label="Ossaryn home"
              className="inline-flex text-primary-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
            >
              <OssarynLogo showSubmark />
            </Link>
            <p className="mt-5 text-sm leading-6 tracking-[0.008em] text-primary-foreground/75">
              Science-informed nutrition, transparent information, and everyday wellness routines
              designed with quiet restraint.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-wide text-sunbeam">
              Storefront
            </h2>
            <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
              <li>
                <a className="header-link" href="#shop">
                  Product discovery
                </a>
              </li>
              <li>
                <a className="header-link" href="#featured">
                  Featured range
                </a>
              </li>
              <li>
                <a className="header-link" href="#replenishment">
                  Optional replenishment
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenCart} className="header-link text-left">
                  Concept bag
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-wide text-sunbeam">
              Information
            </h2>
            <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
              <li>
                <a className="header-link" href="#about">
                  Why Ossaryn
                </a>
              </li>
              <li>
                <a className="header-link" href="#transparency">
                  Transparency standards
                </a>
              </li>
              <li>
                <a className="header-link" href="#learn">
                  The journal
                </a>
              </li>
              <li>
                <a className="header-link" href="#faq">
                  Help &amp; FAQ
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenAccount} className="header-link text-left">
                  Account preview
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-wide text-sunbeam">
              Portfolio concept note
            </h2>
            <p className="mt-4 text-sm leading-6 tracking-[0.008em] text-primary-foreground/75">
              Ossaryn is a fictional brand and storefront concept. No products are for sale, no
              orders or payments are processed, and no clinical outcomes, certifications, or
              regulatory approvals are claimed.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ossaryn Nutrition &amp; Wellness Concept. All rights reserved.</p>
          <p>Toronto, Canada · Illustrative portfolio storefront</p>
        </div>
      </div>
    </footer>
  );
}
