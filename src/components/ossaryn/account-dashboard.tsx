import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, Heart, LogOut, UserCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { ACCOUNT_TABS, DEMO_CUSTOMER, type AccountTabId } from "@/data/account";
import { cn } from "@/lib/utils";
import {
  AccountAddressesSection,
  AccountOrdersSection,
  AccountOverviewSection,
  AccountProfileSection,
  AccountSettingsSection,
  OrderHistoryList,
  useAccountOrders,
} from "./account-sections";
import { WishlistGrid } from "./wishlist-grid";

type AccountDashboardProps = {
  activeTab?: AccountTabId;
  onTabChange?: (tab: AccountTabId) => void;
};

export function AccountDashboard({ activeTab: controlledTab, onTabChange }: AccountDashboardProps) {
  const { user, isAuthenticated, wishlistProducts, addresses, loginWithDemo, logout } = useAuth();
  const visibleOrders = useAccountOrders();
  const [internalTab, setInternalTab] = useState<AccountTabId>("overview");

  const activeTab = controlledTab ?? internalTab;

  const handleSelectTab = (nextTab: AccountTabId) => {
    if (onTabChange) {
      onTabChange(nextTab);
    } else {
      setInternalTab(nextTab);
    }
  };

  return (
    <div className="bg-background">
      {/* Editorial account header */}
      <section aria-labelledby="account-heading" className="border-b border-border bg-ivory">
        <div className="page-container py-10 sm:py-12">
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
              Account
            </span>
          </nav>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker mb-2">
                {isAuthenticated ? "Concept member account" : "Customer account preview"}
              </p>
              <h1
                id="account-heading"
                className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-4xl"
              >
                {isAuthenticated && user ? user.fullName : "Your Ossaryn account."}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {isAuthenticated && user
                  ? `${user.email} · Concept member since ${user.memberSince}`
                  : "Sign in or preview the demo account to access personal details, addresses, illustrative orders, and saved wishlist items."}
              </p>
            </div>

            {isAuthenticated ? (
              <Button
                type="button"
                variant="outline"
                onClick={logout}
                className="h-11 shrink-0 rounded-sm border-border bg-card px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
              >
                <LogOut className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign out</span>
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  asChild
                  className="h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none whitespace-nowrap"
                >
                  <Link to="/login">
                    <span>Sign in</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-sm border-border bg-card px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
                >
                  <Link to="/register">Create account</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="page-container">
          {!isAuthenticated ? (
            <div className="space-y-12">
              <div className="grid gap-6 border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <p className="section-kicker mb-2">Frontend concept session</p>
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Sign in to explore the complete customer dashboard.
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    Use the Sign in or Registration pages, or load the illustrative demo profile (
                    {DEMO_CUSTOMER.fullName}) with one click. Signing in never clears your concept
                    shopping bag or saved wishlist items.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                  <Button
                    type="button"
                    onClick={() => loginWithDemo()}
                    className="h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none"
                  >
                    <UserCheck className="mr-1.5 h-4 w-4" aria-hidden="true" />
                    <span>Preview demo account</span>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 rounded-sm border-border bg-transparent px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                  >
                    <Link to="/login">Go to sign in</Link>
                  </Button>
                </div>
              </div>

              {/* Guest demo orders section: always shown when orders exist or /account?tab=orders is visited */}
              {(visibleOrders.length > 0 || activeTab === "orders") && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                    <div className="flex items-center gap-2">
                      <ClipboardList className="h-4 w-4 text-forest" aria-hidden="true" />
                      <h2 className="font-display text-xl font-semibold text-ink">
                        Your demo orders{" "}
                        <span className="font-sans text-sm font-normal tabular-nums text-muted-foreground">
                          ({visibleOrders.length})
                        </span>
                      </h2>
                    </div>
                    <Link
                      to="/shop"
                      className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                    >
                      Continue Shopping
                    </Link>
                  </div>

                  <OrderHistoryList orders={visibleOrders} />
                </div>
              )}

              {/* Allow guests to inspect and manage their saved wishlist immediately */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-forest" aria-hidden="true" />
                    <h2 className="font-display text-xl font-semibold text-ink">
                      Saved wishlist{" "}
                      <span className="font-sans text-sm font-normal tabular-nums text-muted-foreground">
                        ({wishlistProducts.length})
                      </span>
                    </h2>
                  </div>
                  <Link
                    to="/shop"
                    className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                  >
                    Browse Shop
                  </Link>
                </div>

                <WishlistGrid />
              </div>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start">
              {/* Account navigation */}
              <nav
                aria-label="Account sections"
                className="flex flex-wrap gap-1.5 border-b border-border pb-5 lg:flex-col lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6"
              >
                {ACCOUNT_TABS.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  const count =
                    tab.id === "wishlist"
                      ? wishlistProducts.length
                      : tab.id === "addresses"
                        ? addresses.length
                        : tab.id === "orders"
                          ? visibleOrders.length
                          : null;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-current={isSelected ? "page" : undefined}
                      onClick={() => handleSelectTab(tab.id)}
                      className={cn(
                        "inline-flex min-h-11 items-center justify-between gap-2 rounded-sm px-3.5 py-2 text-left font-display text-xs font-medium tracking-wide transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring lg:w-full",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-transparent text-muted-foreground hover:bg-stone-wash hover:text-ink",
                      )}
                    >
                      <span>{tab.label}</span>
                      {count !== null && (
                        <span
                          className={cn(
                            "font-sans text-[11px] tabular-nums",
                            isSelected ? "text-primary-foreground/80" : "text-muted-foreground",
                          )}
                        >
                          ({count})
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Active account section content */}
              <div className="min-w-0">
                {activeTab === "overview" && (
                  <AccountOverviewSection onNavigateTab={handleSelectTab} />
                )}
                {activeTab === "profile" && <AccountProfileSection />}
                {activeTab === "addresses" && <AccountAddressesSection />}
                {activeTab === "orders" && <AccountOrdersSection />}
                {activeTab === "wishlist" && (
                  <div className="space-y-6">
                    <div>
                      <p className="section-kicker mb-2">Saved for later</p>
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">
                        Wishlist{" "}
                        <span className="font-sans text-base font-normal tabular-nums text-muted-foreground">
                          ({wishlistProducts.length})
                        </span>
                      </h2>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        Open full product details or move any saved concept directly into your
                        shopping bag.
                      </p>
                    </div>
                    <WishlistGrid />
                  </div>
                )}
                {activeTab === "settings" && <AccountSettingsSection />}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
