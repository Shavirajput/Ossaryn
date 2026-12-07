import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AboutPage } from "@/components/ossaryn/about-page";
import { ArticlePage } from "@/components/ossaryn/article-page";
import { CartPage } from "@/components/ossaryn/cart-page";
import { CollectionPage } from "@/components/ossaryn/collection-page";
import { ContactPage } from "@/components/ossaryn/contact-page";
import { FaqPage } from "@/components/ossaryn/faq-page";
import { LearnPage } from "@/components/ossaryn/learn-page";
import { NotFoundPage } from "@/components/ossaryn/not-found-page";
import { PolicyPage } from "@/components/ossaryn/policy-page";
import { ShopPage } from "@/components/ossaryn/shop-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { WishlistPage } from "@/components/ossaryn/wishlist-page";
import { AuthProvider } from "@/context/auth-context";
import { StorefrontProvider } from "@/context/storefront-context";
import { getCollectionBySlug } from "@/data/collections";
import { getJournalArticleBySlug } from "@/data/journal";
import { POLICY_DOCUMENTS } from "@/data/policies";

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.localStorage.clear();
});

function renderMultiPageApp(initialPath: string) {
  const rootRoute = createRootRoute({
    component: () => (
      <AuthProvider>
        <StorefrontProvider>
          <StorefrontShell>
            <Outlet />
          </StorefrontShell>
        </StorefrontProvider>
      </AuthProvider>
    ),
    notFoundComponent: () => (
      <AuthProvider>
        <StorefrontProvider>
          <StorefrontShell>
            <NotFoundPage />
          </StorefrontShell>
        </StorefrontProvider>
      </AuthProvider>
    ),
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <div>Home page stub</div>,
  });
  const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/about",
    component: () => <AboutPage />,
  });
  const contactRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/contact",
    component: () => <ContactPage />,
  });
  const shopRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/shop",
    component: () => <ShopPage />,
  });
  const dailyRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/collections/daily-foundations",
    component: () => <CollectionPage collection={getCollectionBySlug("daily-foundations")!} />,
  });
  const activeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/collections/active-living",
    component: () => <CollectionPage collection={getCollectionBySlug("active-living")!} />,
  });
  const targetedRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/collections/targeted-wellness",
    component: () => <CollectionPage collection={getCollectionBySlug("targeted-wellness")!} />,
  });
  const productRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/products/$slug",
    component: () => <div>Product detail stub</div>,
  });
  const cartRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/cart",
    component: () => <CartPage />,
  });
  const learnRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/learn",
    component: () => <LearnPage />,
  });
  const articleRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/learn/$slug",
    component: () => <ArticlePage article={getJournalArticleBySlug("reading-a-label")!} />,
  });
  const faqRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/faq",
    component: () => <FaqPage />,
  });
  const wishlistRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/wishlist",
    component: () => <WishlistPage />,
  });
  const accountRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/account",
    component: () => <div>Account stub</div>,
  });
  const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: () => <div>Login stub</div>,
  });
  const registerRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/register",
    component: () => <div>Register stub</div>,
  });
  const privacyRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/privacy-policy",
    component: () => <PolicyPage policy={POLICY_DOCUMENTS["privacy-policy"]} />,
  });
  const termsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/terms",
    component: () => <PolicyPage policy={POLICY_DOCUMENTS.terms} />,
  });
  const shippingRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/shipping-returns",
    component: () => <PolicyPage policy={POLICY_DOCUMENTS["shipping-returns"]} />,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([
      indexRoute,
      aboutRoute,
      contactRoute,
      shopRoute,
      dailyRoute,
      activeRoute,
      targetedRoute,
      productRoute,
      cartRoute,
      learnRoute,
      articleRoute,
      faqRoute,
      wishlistRoute,
      accountRoute,
      loginRoute,
      registerRoute,
      privacyRoute,
      termsRoute,
      shippingRoute,
    ]),
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return {
    router,
    ...render(<RouterProvider router={router} />),
  };
}

describe("Multi-page navigation, About page, dropdowns, and footer", () => {
  it("renders complete About Ossaryn story sections, opens Header dropdowns, and validates Footer newsletter", async () => {
    renderMultiPageApp("/about");

    expect(
      await screen.findByRole("heading", {
        name: /A calmer standard for everyday nutrition storefronts/i,
      }),
    ).toBeTruthy();

    // Purpose/Mission/Vision, Core Values, Responsible Nutrition, and Shop CTA
    expect(screen.getByRole("heading", { name: /Built around clarity, not noise/i })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /Four values behind every page and product template/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /Everyday basics always outweigh quick fixes/i }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: /Shop the collection/i })).toBeTruthy();

    // Open Shop dropdown
    fireEvent.click(screen.getByRole("button", { name: /^Shop$/i }));
    expect(screen.getByRole("menuitem", { name: /Daily Foundations/i })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: /Active Living/i })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: /Targeted Wellness/i })).toBeTruthy();

    // Open Help dropdown
    fireEvent.click(screen.getByRole("button", { name: /^Help$/i }));
    expect(screen.getByRole("menuitem", { name: /Frequently Asked Questions/i })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: /Contact Ossaryn/i })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: /Shipping & Returns/i })).toBeTruthy();

    // Validate footer newsletter
    const newsletterInput = screen.getByLabelText(/Newsletter email/i);
    fireEvent.change(newsletterInput, { target: { value: "invalid" } });
    fireEvent.click(screen.getByRole("button", { name: /Subscribe to newsletter preview/i }));
    expect(await screen.findByText(/Please enter a valid email address/i)).toBeTruthy();

    fireEvent.change(newsletterInput, { target: { value: "reader@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Subscribe to newsletter preview/i }));
    expect(await screen.findByText(/Confirmed locally for newsletter preview/i)).toBeTruthy();
  });
});

describe("Collections, Cart Page, and Wishlist Page", () => {
  it("renders collection items, persists bag state to /cart, and manages /wishlist", async () => {
    const { router } = renderMultiPageApp("/collections/daily-foundations");

    expect(
      await screen.findByRole("heading", {
        name: /Steady morning essentials built for everyday clarity/i,
        level: 1,
      }),
    ).toBeTruthy();
    expect(screen.getByText("Daily Essentials")).toBeTruthy();
    expect(screen.getByText("Whole-Plant Fibre Blend")).toBeTruthy();

    // Save Daily Essentials to wishlist and add to bag
    fireEvent.click(screen.getByRole("button", { name: /Save Daily Essentials to wishlist/i }));
    const addButtons = screen.getAllByRole("button", { name: /Add to bag/i });
    fireEvent.click(addButtons[0]);

    // Close CartDrawer via Escape then visit full /cart page
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    await router.navigate({ to: "/cart" });

    expect(await screen.findByRole("heading", { name: /Shopping Bag/i, level: 1 })).toBeTruthy();
    expect(screen.getAllByText(/\$32/).length).toBeGreaterThan(0);

    // Increase quantity on /cart -> subtotal becomes $64
    fireEvent.click(screen.getByRole("button", { name: /Increase quantity of Daily Essentials/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/\$64/).length).toBeGreaterThan(0);
    });

    // Clear bag -> empty cart message appears
    fireEvent.click(screen.getByRole("button", { name: /Clear bag/i }));
    expect(await screen.findByText(/Your shopping bag is currently empty/i)).toBeTruthy();

    // Navigate to dedicated /wishlist page -> Daily Essentials is saved and can be added to bag
    await router.navigate({ to: "/wishlist" });
    expect(await screen.findByRole("heading", { name: /Your Wishlist/i, level: 1 })).toBeTruthy();
    expect(screen.getByRole("link", { name: /^Daily Essentials$/i })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Add all to bag/i }));
    expect(await screen.findByText(/Illustrative subtotal/i)).toBeTruthy();
  });
});

describe("Education Hub, Journal Article, FAQ, Contact, Policy, and 404 pages", () => {
  it("searches and filters journal guides on /learn and renders full article with Table of Contents at /learn/$slug", async () => {
    const { router } = renderMultiPageApp("/learn");

    expect(
      await screen.findByRole("heading", { name: /Practical guides for reading labels/i }),
    ).toBeTruthy();

    // Related products section on Education Hub
    expect(
      screen.getByRole("heading", { name: /Explore the labels discussed in our guides/i }),
    ).toBeTruthy();

    // Search functionality & empty state reset
    const searchInput = screen.getByLabelText(/Search education guides/i);
    fireEvent.change(searchInput, { target: { value: "nonexistent-topic-xyz" } });
    expect(screen.getByText(/No matching education guides found/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Reset search and filters/i }));

    // Category filter
    fireEvent.click(screen.getByRole("button", { name: /Sourcing & quality/i }));
    expect(
      screen.getByRole("link", {
        name: /Understanding non-active ingredients, capsule shells, and delivery formats/i,
      }),
    ).toBeTruthy();

    // Individual article with Table of Contents, author/date, and Back to Education Hub
    await router.navigate({ to: "/learn/$slug", params: { slug: "reading-a-label" } });
    expect(
      await screen.findByRole("heading", {
        name: /A better starting point for reading a nutrition label/i,
        level: 1,
      }),
    ).toBeTruthy();
    expect(screen.getByRole("navigation", { name: /Table of contents/i })).toBeTruthy();
    expect(screen.getByText(/Published November 14, 2026/i)).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Back to Education Hub/i }).length).toBeGreaterThan(
      0,
    );
  });

  it("displays all 6 FAQ categories, searches entries, and toggles accessible disclosure panels on /faq", async () => {
    renderMultiPageApp("/faq");

    expect(
      await screen.findByRole("heading", { name: /Clear answers, without fine print/i }),
    ).toBeTruthy();

    // Assert all 6 requested category filter buttons exist
    expect(screen.getByRole("button", { name: /^Products and ingredients$/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /^Orders and payments$/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /^Shipping and delivery$/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /^Returns and refunds$/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /^Subscriptions$/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /^Customer accounts$/i })).toBeTruthy();

    // Filter via search & expand disclosure answer
    const searchInput = screen.getByLabelText(/Search frequently asked questions/i);
    fireEvent.change(searchInput, { target: { value: "passwords" } });
    const questionTrigger = screen.getByRole("button", {
      name: /Are passwords stored when I test Sign In, Registration, or Password Recovery/i,
    });
    expect(questionTrigger).toBeTruthy();
    fireEvent.click(questionTrigger);
    expect(await screen.findByText(/immediately discards passwords/i)).toBeTruthy();
  });

  it("validates Name, Email, Subject, and Message and confirms inquiry on /contact", async () => {
    renderMultiPageApp("/contact");

    expect(
      await screen.findByRole("heading", {
        name: /Straightforward help, answered in plain language/i,
      }),
    ).toBeTruthy();

    // FAQ shortcut present
    expect(screen.getByRole("link", { name: /Visit Help & FAQ/i })).toBeTruthy();

    // Empty submission triggers all 4 field validation errors
    fireEvent.click(screen.getByRole("button", { name: /Submit inquiry preview/i }));
    expect(await screen.findByText(/Please enter your name/i)).toBeTruthy();
    expect(screen.getByText(/Please enter your email address/i)).toBeTruthy();
    expect(screen.getByText(/Please enter a subject for your inquiry/i)).toBeTruthy();
    expect(screen.getByText(/Please enter a message of at least 10 characters/i)).toBeTruthy();

    // Valid submission displays confirmation with subject
    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: "Elena Park" } });
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "elena@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: "Daily Essentials format question" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Reviewing the multi-page Ossaryn nutrition storefront concept." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Submit inquiry preview/i }));

    expect(await screen.findByText(/Inquiry preview confirmed/i)).toBeTruthy();
    expect(screen.getByText(/Thank you, Elena Park/i)).toBeTruthy();
    expect(screen.getByText(/Daily Essentials format question/i)).toBeTruthy();
  });

  it("renders all structured sections on /privacy-policy, /terms, and /shipping-returns", async () => {
    const { router } = renderMultiPageApp("/privacy-policy");
    expect(
      await screen.findByRole("heading", { name: /^Privacy Policy$/i, level: 1 }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: /1\. Information collected/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /3\. Cookies & local storage/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /6\. Customer rights/i })).toBeTruthy();

    await router.navigate({ to: "/terms" });
    expect(
      await screen.findByRole("heading", { name: /^Terms & Conditions$/i, level: 1 }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: /1\. Website usage/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /6\. Limitation of liability/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /7\. Applicable policies/i })).toBeTruthy();

    await router.navigate({ to: "/shipping-returns" });
    expect(
      await screen.findByRole("heading", { name: /^Shipping & Returns$/i, level: 1 }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: /1\. Shipping information/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /4\. Return eligibility/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /6\. Damaged or incorrect orders/i })).toBeTruthy();
  });

  it("renders branded 404 NotFoundPage with Return home and Continue shopping buttons", async () => {
    renderMultiPageApp("/non-existent-ossaryn-page");

    expect(
      await screen.findByRole("heading", {
        name: /We couldn't find the page you were looking for/i,
        level: 1,
      }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: /Return home/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Continue shopping/i })).toBeTruthy();
  });
});
