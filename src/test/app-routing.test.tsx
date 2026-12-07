import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { COLLECTIONS } from "@/data/collections";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { ALL_PRODUCTS } from "@/data/products";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const buildRouter = () =>
    createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it("matches brand pages (/, /about, /contact)", () => {
    const router = buildRouter();

    expect(router.matchRoutes("/").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/about").at(-1)?.routeId).toBe("/about");
    expect(router.matchRoutes("/contact").at(-1)?.routeId).toBe("/contact");
  });

  it("matches shopping, checkout, and order confirmation pages (/shop, collections, /products/$slug, /cart, /checkout, /order-confirmation/$orderId)", () => {
    const router = buildRouter();

    expect(router.matchRoutes("/shop").at(-1)?.routeId).toBe("/shop");
    expect(router.matchRoutes("/cart").at(-1)?.routeId).toBe("/cart");
    expect(router.matchRoutes("/checkout").at(-1)?.routeId).toBe("/checkout");
    expect(router.matchRoutes("/order-confirmation/OSS-2026-104").at(-1)?.routeId).toBe(
      "/order-confirmation/$orderId",
    );

    for (const collection of COLLECTIONS) {
      expect(router.matchRoutes(collection.routePath).at(-1)?.routeId).toBe(collection.routePath);
    }

    for (const product of ALL_PRODUCTS) {
      expect(router.matchRoutes(`/products/${product.slug}`).at(-1)?.routeId).toBe(
        "/products/$slug",
      );
    }
  });

  it("matches education pages (/learn, /learn/$slug, /faq)", () => {
    const router = buildRouter();

    expect(router.matchRoutes("/learn").at(-1)?.routeId).toBe("/learn");
    expect(router.matchRoutes("/faq").at(-1)?.routeId).toBe("/faq");

    for (const article of JOURNAL_ARTICLES) {
      expect(router.matchRoutes(`/learn/${article.slug}`).at(-1)?.routeId).toBe("/learn/$slug");
    }
  });

  it("matches customer authentication, account, and wishlist routes", () => {
    const router = buildRouter();

    expect(router.matchRoutes("/login").at(-1)?.routeId).toBe("/login");
    expect(router.matchRoutes("/register").at(-1)?.routeId).toBe("/register");
    expect(router.matchRoutes("/forgot-password").at(-1)?.routeId).toBe("/forgot-password");
    expect(router.matchRoutes("/account").at(-1)?.routeId).toBe("/account");
    expect(router.matchRoutes("/wishlist").at(-1)?.routeId).toBe("/wishlist");
  });

  it("matches legal and policy pages (/privacy-policy, /terms, /shipping-returns)", () => {
    const router = buildRouter();

    expect(router.matchRoutes("/privacy-policy").at(-1)?.routeId).toBe("/privacy-policy");
    expect(router.matchRoutes("/terms").at(-1)?.routeId).toBe("/terms");
    expect(router.matchRoutes("/shipping-returns").at(-1)?.routeId).toBe("/shipping-returns");
  });
});
