import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ProductDetailPage } from "@/components/ossaryn/product-detail-page";
import { ShopPage } from "@/components/ossaryn/shop-page";
import { AuthProvider } from "@/context/auth-context";
import { StorefrontProvider } from "@/context/storefront-context";
import { ALL_PRODUCTS, filterAndSortProducts, getProductBySlug } from "@/data/products";

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.localStorage.clear();
});

function renderWithStorefrontRouter(ui: React.ReactElement, initialPath = "/shop") {
  const rootRoute = createRootRoute({
    component: () => (
      <AuthProvider>
        <StorefrontProvider>{ui}</StorefrontProvider>
      </AuthProvider>
    ),
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => null,
  });
  const shopRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/shop",
    component: () => null,
  });
  const productRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/products/$slug",
    component: () => null,
  });
  const accountRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/account",
    component: () => null,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, shopRoute, productRoute, accountRoute]),
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return render(<RouterProvider router={router} />);
}

describe("Product data helpers", () => {
  it("filters by category and sorts by relevance, price ascending, and price descending", () => {
    const foundations = filterAndSortProducts(ALL_PRODUCTS, "foundations", "relevance");
    expect(foundations.map((p) => p.slug)).toEqual(["daily-essentials", "whole-plant-fibre-blend"]);

    const ascending = filterAndSortProducts(ALL_PRODUCTS, "all", "price-asc");
    expect(ascending[0].price).toBe(24);
    expect(ascending.at(-1)?.price).toBe(38);

    const descending = filterAndSortProducts(ALL_PRODUCTS, "all", "price-desc");
    expect(descending[0].price).toBe(38);
    expect(descending.at(-1)?.price).toBe(24);
  });

  it("retrieves every product by slug and returns undefined for missing slugs", () => {
    for (const product of ALL_PRODUCTS) {
      expect(getProductBySlug(product.slug)?.id).toBe(product.id);
    }
    expect(getProductBySlug("missing-product")).toBeUndefined();
  });
});

describe("Shop page filtering, sorting, and bag integration", () => {
  it("filters products by category and sorts by price", async () => {
    renderWithStorefrontRouter(<ShopPage />);

    expect(
      await screen.findByRole("heading", { name: /Everyday nutrition concepts/i }),
    ).toBeTruthy();

    // All 6 products shown initially
    expect(screen.getAllByRole("article")).toHaveLength(ALL_PRODUCTS.length);

    // Filter to Hydration & drops
    fireEvent.click(screen.getByRole("button", { name: /Hydration & drops/i }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("Botanical Electrolyte Drops")).toBeTruthy();

    // Reset to All products and sort by Price: Low to High
    fireEvent.click(screen.getByRole("button", { name: /All products/i }));
    const sortSelect = screen.getByLabelText(/Sort by/i);
    fireEvent.change(sortSelect, { target: { value: "price-asc" } });

    const headings = screen.getAllByRole("heading", { level: 3 }).map((el) => el.textContent);
    expect(headings[0]).toBe("Single-Serve Mix");
    expect(headings.at(-1)).toBe("Plant Protein");
  });

  it("adds from Shop, updates quantity, recalculates subtotal, and removes item in concept bag", async () => {
    renderWithStorefrontRouter(<ShopPage />);

    const addButtons = await screen.findAllByRole("button", { name: /Add to bag/i });
    // First product in relevance order is Daily Essentials ($32 CAD)
    fireEvent.click(addButtons[0]);

    // CartDrawer opens automatically with 1 item and $32 subtotal
    expect(await screen.findByText(/Illustrative subtotal/i)).toBeTruthy();
    expect(screen.getAllByText(/\$32/).length).toBeGreaterThan(0);

    // Increment quantity to 2 -> subtotal becomes $64
    fireEvent.click(screen.getByRole("button", { name: /Increase quantity of Daily Essentials/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/\$64/).length).toBeGreaterThan(0);
    });

    // Remove item -> empty bag state shown
    fireEvent.click(screen.getByRole("button", { name: /Remove Daily Essentials from bag/i }));
    expect(await screen.findByText(/Your concept bag is empty/i)).toBeTruthy();
  });
});

describe("Product detail page interactions", () => {
  it("switches gallery images, switches inspectable info tabs, adjusts quantity, and adds to bag", async () => {
    const product = getProductBySlug("plant-protein")!;
    renderWithStorefrontRouter(
      <ProductDetailPage product={product} />,
      `/products/${product.slug}`,
    );

    expect(await screen.findByRole("heading", { name: "Plant Protein", level: 1 })).toBeTruthy();

    // Switch gallery thumbnail to image 2
    fireEvent.click(screen.getByRole("button", { name: /View image 2:/i }));
    expect(screen.getByText("2 / 3")).toBeTruthy();

    // Switch inspectable info tabs
    fireEvent.click(screen.getByRole("tab", { name: /Usage & cautions/i }));
    expect(screen.getByText(/Relevant cautions/i)).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: /Transparency & quality/i }));
    expect(screen.getByText(/Batch documentation model/i)).toBeTruthy();

    // Increment quantity to 2 ($38 x 2 = $76) and add to bag
    fireEvent.click(screen.getByRole("button", { name: /Increase quantity/i }));
    expect(screen.getByTestId("pdp-quantity-value").textContent).toBe("2");

    fireEvent.click(screen.getByRole("button", { name: /Add to concept bag/i }));

    expect(await screen.findByText(/Illustrative subtotal/i)).toBeTruthy();
    expect(screen.getAllByText(/\$76/).length).toBeGreaterThan(0);
  });
});
