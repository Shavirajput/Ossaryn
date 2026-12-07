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
import { ForgotPasswordPage } from "@/components/ossaryn/forgot-password-page";
import { LoginPage } from "@/components/ossaryn/login-page";
import { RegisterPage } from "@/components/ossaryn/register-page";
import { ShopPage } from "@/components/ossaryn/shop-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { AuthProvider } from "@/context/auth-context";
import { StorefrontProvider } from "@/context/storefront-context";

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.localStorage.clear();
});

function renderStorefrontApp(initialPath: string) {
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
    component: () => <div>Product detail view</div>,
  });

  const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: () => <LoginPage />,
  });

  const registerRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/register",
    component: () => <RegisterPage />,
  });

  const forgotRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/forgot-password",
    component: () => <ForgotPasswordPage />,
  });

  const accountRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/account",
    component: () => <AccountDashboard />,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([
      indexRoute,
      shopRoute,
      productRoute,
      loginRoute,
      registerRoute,
      forgotRoute,
      accountRoute,
    ]),
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return {
    router,
    ...render(<RouterProvider router={router} />),
  };
}

describe("Login validation, password visibility, and security boundaries", () => {
  it("validates login inputs, toggles password visibility, and never stores passwords in storage", async () => {
    renderStorefrontApp("/login");

    expect(await screen.findByRole("heading", { name: /Welcome back to Ossaryn/i })).toBeTruthy();

    // Submit empty form -> validation errors appear
    fireEvent.click(screen.getByRole("button", { name: /Sign in to concept account/i }));
    expect(await screen.findByText(/Please enter your email address/i)).toBeTruthy();
    expect(screen.getByText(/Please enter your password/i)).toBeTruthy();

    // Test password visibility toggle
    const passwordInput = screen.getByLabelText(/^Password$/i) as HTMLInputElement;
    expect(passwordInput.type).toBe("password");

    const toggleBtn = screen.getByRole("button", { name: /Show password/i });
    fireEvent.click(toggleBtn);
    expect(passwordInput.type).toBe("text");
    expect(toggleBtn.getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: /Hide password/i }));
    expect(passwordInput.type).toBe("password");

    // Enter valid credentials with Remember Me checked
    const secretDemoPassword = "TestPassword99!";
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "alex.rivera@example.com" },
    });
    fireEvent.change(passwordInput, { target: { value: secretDemoPassword } });
    fireEvent.click(screen.getByLabelText(/Remember my concept profile/i));
    fireEvent.click(screen.getByRole("button", { name: /Sign in to concept account/i }));

    // Navigates to customer account dashboard
    expect(await screen.findByRole("heading", { name: /Alex Rivera/i, level: 1 })).toBeTruthy();

    // Assert password is NEVER stored in localStorage or sessionStorage
    const allLocalValues = Object.values(window.localStorage).join(" ");
    const allSessionValues = Object.values(window.sessionStorage).join(" ");
    expect(allLocalValues).not.toContain(secretDemoPassword);
    expect(allSessionValues).not.toContain(secretDemoPassword);
    expect(window.localStorage.getItem("ossaryn-concept-account-v1")).toContain(
      "alex.rivera@example.com",
    );
  });
});

describe("Registration validation and preview flow", () => {
  it("validates required fields, password rules, confirmation match, and terms consent", async () => {
    renderStorefrontApp("/register");

    expect(
      await screen.findByRole("heading", { name: /Create an Ossaryn concept account/i }),
    ).toBeTruthy();

    // Submit empty -> validation errors
    fireEvent.click(screen.getByRole("button", { name: /Create concept account/i }));
    expect(await screen.findByText(/Please enter your full name/i)).toBeTruthy();
    expect(screen.getByText(/Please enter your email address/i)).toBeTruthy();
    expect(screen.getByText(/Please create a password/i)).toBeTruthy();
    expect(screen.getByText(/Please confirm your password/i)).toBeTruthy();
    expect(screen.getByText(/Please review and accept the concept terms/i)).toBeTruthy();

    // Fill invalid weak password + mismatched confirmation
    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: "Jordan Ellis" } });
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "jordan@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: "weak" } });
    fireEvent.change(screen.getByLabelText(/^Confirm password$/i), {
      target: { value: "different" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Create concept account/i }));

    expect(await screen.findByText(/Please meet all password requirements/i)).toBeTruthy();
    expect(screen.getByText(/Passwords do not match/i)).toBeTruthy();

    // Fix password, confirm password, and accept terms
    fireEvent.change(screen.getByLabelText(/^Password$/i), {
      target: { value: "Botanical2026!" },
    });
    fireEvent.change(screen.getByLabelText(/^Confirm password$/i), {
      target: { value: "Botanical2026!" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /Create concept account/i }));

    // Shows successful registration preview
    expect(await screen.findByText(/Registration preview complete/i)).toBeTruthy();
    expect(screen.getByText(/Welcome, Jordan Ellis/i)).toBeTruthy();
  });
});

describe("Password recovery flow", () => {
  it("validates recovery email, displays confirmation, and validates new password interface", async () => {
    renderStorefrontApp("/forgot-password");

    expect(
      await screen.findByRole("heading", { name: /Recover access to your account/i }),
    ).toBeTruthy();

    // Invalid email check
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "not-an-email" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send recovery preview/i }));
    expect(await screen.findByText(/Please enter a valid email address/i)).toBeTruthy();

    // Valid email -> recovery confirmation
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "member@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send recovery preview/i }));
    expect(await screen.findByText(/Recovery confirmation preview/i)).toBeTruthy();

    // Advance to new password interface
    fireEvent.click(screen.getByRole("button", { name: /Preview new password interface/i }));
    expect(
      await screen.findByRole("heading", { name: /Set a new concept password/i }),
    ).toBeTruthy();

    // Submit valid matching new password
    fireEvent.change(screen.getByLabelText(/^New password$/i), {
      target: { value: "ForestSage2026!" },
    });
    fireEvent.change(screen.getByLabelText(/^Confirm new password$/i), {
      target: { value: "ForestSage2026!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Update concept password/i }));

    expect(await screen.findByText(/Concept reset confirmed/i)).toBeTruthy();
  });
});

describe("Account navigation, wishlist, and bag persistence across authentication", () => {
  it("navigates all account tabs, manages wishlist items, and preserves shopping bag across login and logout", async () => {
    const { router } = renderStorefrontApp("/shop");

    expect(
      await screen.findByRole("heading", { name: /Everyday nutrition concepts/i }),
    ).toBeTruthy();

    // 1. Add Daily Essentials ($32) to bag AND save Plant Protein to wishlist from Shop
    const addButtons = screen.getAllByRole("button", { name: /Add to bag/i });
    fireEvent.click(addButtons[0]);
    expect(await screen.findByText(/Illustrative subtotal/i)).toBeTruthy();
    expect(screen.getAllByText(/\$32/).length).toBeGreaterThan(0);

    // Close bag drawer via Escape
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });

    // Save Plant Protein to wishlist
    const savePlantProtein = screen.getByRole("button", {
      name: /Save Plant Protein to wishlist/i,
    });
    fireEvent.click(savePlantProtein);
    expect(savePlantProtein.getAttribute("aria-pressed")).toBe("true");

    // 2. Navigate to /login and sign in -> verify bag count (1) is preserved!
    await router.navigate({ to: "/login" });
    expect(await screen.findByRole("heading", { name: /Welcome back to Ossaryn/i })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Preview demo account/i }));

    // Now on /account dashboard as Claire Mercer
    expect(await screen.findByRole("heading", { name: /Claire Mercer/i, level: 1 })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Open concept bag, 1 item/i })).toBeTruthy();

    // 3. Navigate across Account Dashboard tabs
    fireEvent.click(screen.getByRole("button", { name: /^Personal info$/i }));
    expect(await screen.findByRole("heading", { name: /Contact & routine profile/i })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Addresses/i }));
    expect(await screen.findByRole("heading", { name: /Saved shipping addresses/i })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Order history/i }));
    expect(
      await screen.findByRole("heading", { name: /Illustrative order history/i }),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Settings/i }));
    expect(await screen.findByRole("heading", { name: /Account settings/i })).toBeTruthy();

    // 4. Open Wishlist tab -> verify Plant Protein is saved, add to bag ($32 + $38 = $70), then remove from wishlist
    fireEvent.click(screen.getByRole("button", { name: /Wishlist/i }));
    expect(await screen.findByRole("link", { name: /^Plant Protein$/i })).toBeTruthy();

    const wishlistAddButtons = screen.getAllByRole("button", { name: /Add to bag/i });
    fireEvent.click(wishlistAddButtons[0]);

    await waitFor(() => {
      expect(screen.getAllByText(/\$70/).length).toBeGreaterThan(0);
    });

    // Close bag drawer and remove Plant Protein from wishlist
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    fireEvent.click(screen.getByRole("button", { name: /Remove Plant Protein from wishlist/i }));
    expect(await screen.findByText(/No saved concepts yet/i)).toBeTruthy();

    // 5. Sign out -> verify bag STILL preserves 2 items!
    fireEvent.click(screen.getByRole("button", { name: /^Sign out$/i }));
    expect(await screen.findByRole("heading", { name: /Your Ossaryn account/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Open concept bag, 2 items/i })).toBeTruthy();
  });
});
