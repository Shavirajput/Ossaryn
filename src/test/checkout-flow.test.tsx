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

import { AccountDashboard } from "@/components/ossaryn/account-dashboard";
import { CartPage } from "@/components/ossaryn/cart-page";
import { CheckoutPage } from "@/components/ossaryn/checkout-page";
import { OrderConfirmationPage } from "@/components/ossaryn/order-confirmation-page";
import { ShopPage } from "@/components/ossaryn/shop-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { AuthProvider } from "@/context/auth-context";
import { StorefrontProvider } from "@/context/storefront-context";
import { isValidAccountTab, type AccountTabId } from "@/data/account";

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.localStorage.clear();
});

function renderCheckoutApp(initialPath: string) {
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
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <div>Home stub</div>,
  });

  const shopRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/shop",
    component: () => <ShopPage />,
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

  const checkoutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/checkout",
    component: () => <CheckoutPage />,
  });

  const confirmationRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/order-confirmation/$orderId",
    component: function OrderConfirmationWrapper() {
      const { orderId } = confirmationRoute.useParams();
      return <OrderConfirmationPage orderId={orderId} />;
    },
  });

  const accountRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/account",
    validateSearch: (search: Record<string, unknown>): { tab?: AccountTabId } => {
      if (isValidAccountTab(search.tab) && search.tab !== "overview") {
        return { tab: search.tab };
      }
      return {};
    },
    component: function AccountWrapper() {
      const search = accountRoute.useSearch();
      const navigate = accountRoute.useNavigate();
      return (
        <AccountDashboard
          activeTab={search.tab ?? "overview"}
          onTabChange={(nextTab) => {
            void navigate({ search: nextTab === "overview" ? {} : { tab: nextTab } });
          }}
        />
      );
    },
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

  const shippingRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/shipping-returns",
    component: () => <div>Shipping returns stub</div>,
  });

  const contactRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/contact",
    component: () => <div>Contact stub</div>,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([
      indexRoute,
      shopRoute,
      productRoute,
      cartRoute,
      checkoutRoute,
      confirmationRoute,
      accountRoute,
      loginRoute,
      registerRoute,
      shippingRoute,
      contactRoute,
    ]),
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return {
    router,
    ...render(<RouterProvider router={router} />),
  };
}

describe("Cart page totals, promo codes, and persistence", () => {
  it("shows empty cart state with Continue Shopping CTA when bag is empty", async () => {
    renderCheckoutApp("/cart");

    expect(
      await screen.findByRole("heading", { name: /Your shopping bag is currently empty/i }),
    ).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Continue Shopping/i }).length).toBeGreaterThan(0);
  });

  it("persists cart across refresh, updates quantities, applies promo code, and links to checkout", async () => {
    // Seed cart from Shop page
    const firstMount = renderCheckoutApp("/shop");
    expect(
      await screen.findByRole("heading", { name: /Everyday nutrition concepts/i }),
    ).toBeTruthy();

    const addButtons = screen.getAllByRole("button", { name: /Add to bag/i });
    fireEvent.click(addButtons[0]); // Daily Essentials $32

    await waitFor(() => {
      expect(window.localStorage.getItem("ossaryn-concept-bag-v1")).toContain("daily-essentials");
    });

    // Simulate full browser reload by unmounting and remounting directly at /cart
    firstMount.unmount();

    const { router } = renderCheckoutApp("/cart");
    expect(await screen.findByRole("link", { name: /Daily Essentials/i })).toBeTruthy();

    // Verify subtotal ($32.00) and shipping estimate ($8.00)
    expect(screen.getAllByText(/\$32\.00/).length).toBeGreaterThan(0);
    expect(screen.getByText(/\$8\.00 CAD/)).toBeTruthy();

    // Apply concept promo code WELLNESS10 (10% off $32 = $3.20)
    fireEvent.change(screen.getByLabelText(/Concept discount code/i), {
      target: { value: "WELLNESS10" },
    });
    fireEvent.click(screen.getByRole("button", { name: /^Apply$/i }));
    expect((await screen.findAllByText(/WELLNESS10 applied/i)).length).toBeGreaterThan(0);
    expect(screen.getByText(/-\$3\.20 CAD|−\$3\.20 CAD/)).toBeTruthy();

    // Increase quantity to 2 ($64.00 subtotal)
    fireEvent.click(screen.getByRole("button", { name: /Increase quantity of Daily Essentials/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/\$64\.00/).length).toBeGreaterThan(0);
    });

    // Click Proceed to Checkout -> navigates to /checkout
    fireEvent.click(screen.getByRole("link", { name: /Proceed to Checkout/i }));
    expect(await screen.findByRole("heading", { name: /^Checkout$/i, level: 1 })).toBeTruthy();
    expect(router.state.location.pathname).toBe("/checkout");
  });
});

describe("Multi-step checkout validation, review edit, order confirmation, and account history", () => {
  it("validates fields, preserves data across steps & edits, places demo order, clears cart, persists confirmation, and displays in Account", async () => {
    // Seed 1 item ($32 Daily Essentials) in localStorage before opening /checkout
    window.localStorage.setItem(
      "ossaryn-concept-bag-v1",
      JSON.stringify([{ productId: "daily-essentials", quantity: 1, cadence: "one-time" }]),
    );

    const { router, unmount } = renderCheckoutApp("/checkout");

    expect(await screen.findByRole("heading", { name: /^Checkout$/i, level: 1 })).toBeTruthy();
    expect(await screen.findByLabelText(/Full name/i)).toBeTruthy();

    // 1. Validation blocks advancing when required fields are empty
    fireEvent.click(screen.getByRole("button", { name: /Continue to delivery/i }));
    expect(await screen.findByText(/Please enter your full name/i)).toBeTruthy();
    expect(screen.getByText(/Please enter your email address/i)).toBeTruthy();
    expect(screen.getByText(/Please enter a phone number/i)).toBeTruthy();
    expect(screen.getByText(/Please enter your street address/i)).toBeTruthy();
    expect(screen.getByText(/Please enter a postal or ZIP code/i)).toBeTruthy();

    // 2. Enter valid contact and shipping details
    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: "Morgan Patel" } });
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: "morgan.patel@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Phone number/i), {
      target: { value: "+1 (416) 555-0192" },
    });
    fireEvent.change(screen.getByLabelText(/Street address/i), {
      target: { value: "215 Ossington Avenue" },
    });
    fireEvent.change(screen.getByLabelText(/Apartment \/ Suite/i), {
      target: { value: "Suite 4B" },
    });
    fireEvent.change(screen.getByLabelText(/^City/i), { target: { value: "Toronto" } });
    fireEvent.change(screen.getByLabelText(/Province \/ State/i), { target: { value: "ON" } });
    fireEvent.change(screen.getByLabelText(/Postal \/ ZIP code/i), {
      target: { value: "M6J 2Z9" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Continue to delivery/i }));

    // 3. Step 2: Delivery method (switch to Express shipping $18.00)
    expect(await screen.findByLabelText(/Express shipping/i)).toBeTruthy();
    fireEvent.click(screen.getByLabelText(/Express shipping/i));
    expect(screen.getAllByText(/\$18\.00 CAD/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: /Continue to payment/i }));

    // 4. Step 3: Payment method (Demo) — verify clear non-processing notice & toggle PayPal vs Card
    expect(await screen.findByText(/payments are not processed/i)).toBeTruthy();

    fireEvent.click(screen.getByLabelText(/PayPal \(demo interface\)/i));
    expect(screen.getByLabelText(/PayPal email \(demo preview\)/i)).toBeTruthy();

    // Switch back to Credit / Debit Card (Demo)
    fireEvent.click(screen.getByLabelText(/Credit \/ Debit Card \(demo interface\)/i));
    expect(screen.getByText(/4242/i)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /^Review order$/i }));

    // 5. Step 4: Order Review — verify details & test Edit button preserving data
    expect(await screen.findByRole("button", { name: /Place demo order/i })).toBeTruthy();
    expect(screen.getByText("Morgan Patel")).toBeTruthy();
    expect(screen.getByText(/215 Ossington Avenue, Suite 4B/i)).toBeTruthy();
    expect(screen.getAllByText(/Express shipping/i).length).toBeGreaterThan(0);

    // Edit shipping address -> confirm entered values are preserved, update city, return to Review
    fireEvent.click(screen.getByRole("button", { name: /Edit shipping address/i }));
    const cityInput = (await screen.findByLabelText(/^City/i)) as HTMLInputElement;
    expect(cityInput.value).toBe("Toronto");
    fireEvent.change(cityInput, { target: { value: "Ottawa" } });

    fireEvent.click(screen.getByRole("button", { name: /Continue to delivery/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue to payment/i }));
    fireEvent.click(screen.getByRole("button", { name: /^Review order$/i }));

    expect(await screen.findByText(/Ottawa, ON M6J 2Z9/i)).toBeTruthy();

    // 6. Place Demo Order -> creates unique OSS- order ID, clears cart, redirects to /order-confirmation/$orderId
    fireEvent.click(screen.getByRole("button", { name: /Place demo order/i }));

    expect(
      await screen.findByRole("heading", {
        name: /Thank you, Morgan\. Your demo order is recorded/i,
      }),
    ).toBeTruthy();

    const confirmationPath = router.state.location.pathname;
    expect(confirmationPath).toMatch(/^\/order-confirmation\/OSS-\d{4}-[A-Z0-9]+$/);
    const createdOrderId = confirmationPath.replace("/order-confirmation/", "");

    // Cart was cleared ONLY after order creation
    expect(screen.getByRole("button", { name: /Open concept bag, 0 items/i })).toBeTruthy();
    expect(window.localStorage.getItem("ossaryn-concept-bag-v1")).toBe("[]");

    // Confirmation page renders order ID, products, shipping address, delivery estimate, and CTAs
    expect(screen.getAllByText(createdOrderId).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Daily Essentials/i })).toBeTruthy();
    expect(screen.getByText(/Ottawa, ON M6J 2Z9/i)).toBeTruthy();
    expect(screen.getByText(/1–2 business days/i)).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Continue Shopping/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /View My Orders/i }).length).toBeGreaterThan(0);

    // 7. Navigate to View My Orders (/account?tab=orders) -> displays newly placed demo order with View order link
    fireEvent.click(screen.getAllByRole("link", { name: /View My Orders/i })[0]);
    expect(await screen.findByText(createdOrderId)).toBeTruthy();
    expect(screen.getByText(/Demo order confirmed/i)).toBeTruthy();
    expect(screen.getByRole("link", { name: /View order/i })).toBeTruthy();

    // 8. Verify confirmation page survives browser reload via localStorage
    unmount();
    renderCheckoutApp(confirmationPath);
    expect(
      await screen.findByRole("heading", {
        name: /Thank you, Morgan\. Your demo order is recorded/i,
      }),
    ).toBeTruthy();
    expect(screen.getAllByText(createdOrderId).length).toBeGreaterThan(0);
  });

  it("shows empty order history state in /account when no demo orders exist", async () => {
    renderCheckoutApp("/account?tab=orders");

    expect(await screen.findByRole("heading", { name: /No demo orders yet/i })).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Continue Shopping/i }).length).toBeGreaterThan(0);
  });
});
