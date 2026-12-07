import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, ShoppingBag, User, X } from "lucide-react";

import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import { OssarynLogo } from "./ossaryn-logo";

type SiteHeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount?: () => void;
};

type OpenDropdown = "shop" | "help" | null;

const SHOP_MENU_LINKS = [
  {
    to: "/shop" as const,
    label: "Shop all concepts",
    note: "Complete illustrative catalog",
  },
  {
    to: "/collections/daily-foundations" as const,
    label: "Daily Foundations",
    note: "Morning capsules & daily fibre",
  },
  {
    to: "/collections/active-living" as const,
    label: "Active Living",
    note: "Plant protein & portable sachets",
  },
  {
    to: "/collections/targeted-wellness" as const,
    label: "Targeted Wellness",
    note: "Evening minerals & electrolyte drops",
  },
  {
    to: "/cart" as const,
    label: "Shopping Bag",
    note: "Full bag & subtotal view",
  },
] as const;

const HELP_MENU_LINKS = [
  {
    to: "/faq" as const,
    label: "Frequently Asked Questions",
    note: "Concept scope, labels & accounts",
  },
  {
    to: "/contact" as const,
    label: "Contact Ossaryn",
    note: "Studio details & inquiry preview",
  },
  {
    to: "/shipping-returns" as const,
    label: "Shipping & Returns",
    note: "Delivery & return policy model",
  },
] as const;

export function SiteHeader({ cartCount, onOpenCart }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const { isAuthenticated, wishlistIds } = useAuth();
  const accountDestination = isAuthenticated ? "/account" : "/login";

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-primary-foreground/12 bg-primary text-primary-foreground">
      <div className="page-container">
        <div className="flex h-16 items-center justify-between gap-8">
          <Link
            to="/"
            onClick={closeAllMenus}
            aria-label="Ossaryn home"
            className="inline-flex items-center text-primary-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
          >
            <OssarynLogo />
          </Link>

          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {/* Shop dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === "shop"}
                aria-haspopup="menu"
                aria-controls="header-shop-menu"
                onClick={() => setOpenDropdown((prev) => (prev === "shop" ? null : "shop"))}
                className={cn(
                  "header-link inline-flex h-10 items-center gap-1.5 font-display text-sm font-medium tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam",
                  openDropdown === "shop" && "text-sunbeam",
                )}
              >
                <span>Shop</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 opacity-80 transition-transform duration-150",
                    openDropdown === "shop" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "shop" && (
                <div
                  id="header-shop-menu"
                  role="menu"
                  aria-label="Shop categories"
                  className="absolute left-0 top-full mt-2 w-72 border border-border bg-card p-2 text-ink shadow-md"
                >
                  {SHOP_MENU_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={closeAllMenus}
                      className="block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-stone-wash focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <span className="block font-display text-sm font-semibold text-ink">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {item.note}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Learn */}
            <Link
              to="/learn"
              onClick={closeAllMenus}
              activeProps={{ className: "text-sunbeam" }}
              className="header-link font-display text-sm font-medium tracking-wide whitespace-nowrap shrink-0"
            >
              Learn
            </Link>

            {/* About */}
            <Link
              to="/about"
              onClick={closeAllMenus}
              activeProps={{ className: "text-sunbeam" }}
              className="header-link font-display text-sm font-medium tracking-wide whitespace-nowrap shrink-0"
            >
              About
            </Link>

            {/* Help dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === "help"}
                aria-haspopup="menu"
                aria-controls="header-help-menu"
                onClick={() => setOpenDropdown((prev) => (prev === "help" ? null : "help"))}
                className={cn(
                  "header-link inline-flex h-10 items-center gap-1.5 font-display text-sm font-medium tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam",
                  openDropdown === "help" && "text-sunbeam",
                )}
              >
                <span>Help</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 opacity-80 transition-transform duration-150",
                    openDropdown === "help" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "help" && (
                <div
                  id="header-help-menu"
                  role="menu"
                  aria-label="Help and support"
                  className="absolute left-0 top-full mt-2 w-72 border border-border bg-card p-2 text-ink shadow-md"
                >
                  {HELP_MENU_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={closeAllMenus}
                      className="block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-stone-wash focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <span className="block font-display text-sm font-semibold text-ink">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {item.note}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2 sm:gap-5 shrink-0">
            <Link
              to={accountDestination}
              onClick={closeAllMenus}
              activeProps={{ className: "text-sunbeam" }}
              aria-label={
                isAuthenticated ? "Open customer account dashboard" : "Sign in to account"
              }
              className="header-link hidden h-10 items-center gap-2 px-1 font-display text-sm font-medium whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
            >
              <User className="h-4 w-4 opacity-80" aria-hidden="true" />
              <span>Account</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                onOpenCart();
              }}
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
            <p className="pt-1 font-display text-[11px] font-semibold tracking-wide text-sunbeam">
              Shop
            </p>
            {SHOP_MENU_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeAllMenus}
                className="header-link flex min-h-11 items-center font-display text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}

            <p className="mt-2 border-t border-primary-foreground/15 pt-3 font-display text-[11px] font-semibold tracking-wide text-sunbeam">
              Explore &amp; Support
            </p>
            <Link
              to="/learn"
              onClick={closeAllMenus}
              className="header-link flex min-h-11 items-center font-display text-sm font-medium"
            >
              Education Hub
            </Link>
            <Link
              to="/about"
              onClick={closeAllMenus}
              className="header-link flex min-h-11 items-center font-display text-sm font-medium"
            >
              About Ossaryn
            </Link>
            <Link
              to="/faq"
              onClick={closeAllMenus}
              className="header-link flex min-h-11 items-center font-display text-sm font-medium"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              onClick={closeAllMenus}
              className="header-link flex min-h-11 items-center font-display text-sm font-medium"
            >
              Contact
            </Link>

            <p className="mt-2 border-t border-primary-foreground/15 pt-3 font-display text-[11px] font-semibold tracking-wide text-sunbeam">
              Customer
            </p>
            <Link
              to={accountDestination}
              onClick={closeAllMenus}
              className="header-link flex min-h-11 items-center font-display text-sm font-medium"
            >
              {isAuthenticated ? "My account" : "Sign in / Account"}
            </Link>
            <Link
              to="/wishlist"
              onClick={closeAllMenus}
              className="header-link flex min-h-11 items-center justify-between font-display text-sm font-medium"
            >
              <span>Wishlist</span>
              <span className="tabular-nums text-xs text-sunbeam">({wishlistIds.length})</span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
