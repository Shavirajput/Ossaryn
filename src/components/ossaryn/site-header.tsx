import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, User, X } from "lucide-react";

import { NAV_LINKS } from "@/data/ossaryn";
import { OssarynLogo } from "./ossaryn-logo";

type SiteHeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
};

export function SiteHeader({ cartCount, onOpenCart, onOpenAccount }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-primary-foreground/12 bg-primary text-primary-foreground">
      <div className="page-container">
        <div className="flex h-16 items-center justify-between gap-8">
          <Link
            to="/"
            aria-label="Ossaryn home"
            className="inline-flex items-center text-primary-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
          >
            <OssarynLogo />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="header-link font-display text-sm font-medium tracking-wide whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              className="header-link hidden h-10 items-center gap-2 px-1 font-display text-sm font-medium whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
            >
              <User className="h-4 w-4 opacity-80" aria-hidden="true" />
              <span>Account</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open concept bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              className="inline-flex h-10 items-center gap-2 border border-primary-foreground/20 px-3.5 font-display text-sm font-medium text-primary-foreground transition-colors hover:border-sunbeam/70 hover:text-sunbeam whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums text-xs text-sunbeam">({cartCount})</span>
            </button>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-primary-foreground transition-colors hover:text-sunbeam lg:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="grid gap-1 border-t border-primary-foreground/15 py-4 lg:hidden"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="header-link flex min-h-11 items-center font-display text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="header-link flex min-h-11 items-center text-left font-display text-sm font-medium sm:hidden"
            >
              Account preview
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
