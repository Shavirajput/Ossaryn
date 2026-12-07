import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShieldAlert,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useStorefront } from "@/context/storefront-context";
import { DEMO_CUSTOMER, INITIAL_DEMO_ORDERS, type AccountTabId } from "@/data/account";
import { REPLENISHMENT_OPTIONS } from "@/data/ossaryn";
import { formatCadenceLabel, formatPrice, type ReplenishmentCadence } from "@/data/products";
import { validateEmail } from "@/lib/auth-validation";
import { formatExactCurrency, type DemoOrderRecord } from "@/lib/checkout";
import { cn } from "@/lib/utils";

type OverviewProps = {
  onNavigateTab: (tab: AccountTabId) => void;
};

export function useAccountOrders(): DemoOrderRecord[] {
  const { user, isAuthenticated } = useAuth();
  const { orders: placedOrders } = useStorefront();

  return useMemo(() => {
    if (!isAuthenticated || user?.id !== DEMO_CUSTOMER.id) {
      return placedOrders;
    }
    const placedIds = new Set(placedOrders.map((order) => order.id));
    const sampleFallback = INITIAL_DEMO_ORDERS.filter((order) => !placedIds.has(order.id));
    return [...placedOrders, ...sampleFallback];
  }, [isAuthenticated, user?.id, placedOrders]);
}

export function AccountOverviewSection({ onNavigateTab }: OverviewProps) {
  const { user, wishlistProducts, addresses } = useAuth();
  const { cartCount, cartSubtotal, setCartOpen } = useStorefront();
  const visibleOrders = useAccountOrders();

  const defaultAddress = addresses.find((addr) => addr.isDefault) ?? addresses[0];

  return (
    <div className="space-y-8">
      <div>
        <p className="section-kicker mb-2">Profile overview</p>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">
          Hello, {user?.fullName}.
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Review your saved concept wishlist, shipping addresses, and illustrative sample order
          records in one calm workspace.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigateTab("wishlist")}
          className="border border-border bg-card p-5 text-left transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <p className="text-xs text-muted-foreground">Saved wishlist</p>
          <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-ink">
            {wishlistProducts.length}
          </p>
          <p className="mt-1 text-xs text-forest">Manage saved items</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("orders")}
          className="border border-border bg-card p-5 text-left transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <p className="text-xs text-muted-foreground">Order history</p>
          <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-ink">
            {visibleOrders.length}
          </p>
          <p className="mt-1 text-xs text-forest">
            {visibleOrders.length === 0 ? "No demo orders yet" : "Inspect order records"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("addresses")}
          className="border border-border bg-card p-5 text-left transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <p className="text-xs text-muted-foreground">Saved addresses</p>
          <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-ink">
            {addresses.length}
          </p>
          <p className="mt-1 text-xs text-forest">Edit delivery book</p>
        </button>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="border border-border bg-card p-5 text-left transition-colors hover:border-forest/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <p className="text-xs text-muted-foreground">Concept bag</p>
          <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-ink">
            {cartCount}{" "}
            <span className="font-sans text-xs font-normal text-muted-foreground">
              · {formatPrice(cartSubtotal)} CAD
            </span>
          </p>
          <p className="mt-1 text-xs text-forest">Open bag drawer</p>
        </button>
      </div>

      <div className="grid gap-6 border-t border-border pt-7 md:grid-cols-2">
        <div className="border border-border bg-card p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-ink">Personal details</h3>
            <button
              type="button"
              onClick={() => onNavigateTab("profile")}
              className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
            >
              Edit
            </button>
          </div>
          <dl className="mt-4 space-y-2.5 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Name</dt>
              <dd className="text-ink">{user?.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Email</dt>
              <dd className="text-ink">{user?.email}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Routine focus</dt>
              <dd className="text-ink">{user?.routineFocus}</dd>
            </div>
          </dl>
        </div>

        <div className="border border-border bg-card p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-ink">Default address</h3>
            <button
              type="button"
              onClick={() => onNavigateTab("addresses")}
              className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
            >
              Manage
            </button>
          </div>
          {defaultAddress ? (
            <div className="mt-4 space-y-1 text-sm text-ink">
              <p className="font-medium">{defaultAddress.label}</p>
              <p className="text-muted-foreground">{defaultAddress.recipient}</p>
              <p className="text-muted-foreground">
                {defaultAddress.street}
                {defaultAddress.unit ? `, ${defaultAddress.unit}` : ""}
              </p>
              <p className="text-muted-foreground">
                {defaultAddress.city}, {defaultAddress.province} {defaultAddress.postalCode}
              </p>
              <p className="text-muted-foreground">{defaultAddress.country}</p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">No saved shipping address yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function AccountProfileSection() {
  const { user, updateProfile } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [routineFocus, setRoutineFocus] = useState(user?.routineFocus ?? "");
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFullName(user.fullName);
    setEmail(user.email);
    setPhone(user.phone);
    setRoutineFocus(user.routineFocus);
  }, [user]);

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (fullName.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      setSavedNotice(false);
      return;
    }
    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      setSavedNotice(false);
      return;
    }

    setError(null);
    updateProfile({ fullName, email, phone, routineFocus });
    setSavedNotice(true);
  };

  return (
    <div className="border border-border bg-card p-6 sm:p-8">
      <p className="section-kicker mb-2">Personal information</p>
      <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">
        Contact &amp; routine profile
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Changes update your local concept session immediately without sending data to a remote
        server.
      </p>

      <form onSubmit={handleSave} noValidate className="mt-7 space-y-5 border-t border-border pt-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="profile-name"
              className="block font-display text-xs font-semibold text-ink"
            >
              Full name
            </label>
            <input
              id="profile-name"
              type="text"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                setSavedNotice(false);
              }}
              className="h-11 w-full rounded-sm border border-border bg-background px-3.5 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-email"
              className="block font-display text-xs font-semibold text-ink"
            >
              Email address
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSavedNotice(false);
              }}
              className="h-11 w-full rounded-sm border border-border bg-background px-3.5 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-phone"
              className="block font-display text-xs font-semibold text-ink"
            >
              Phone (optional)
            </label>
            <input
              id="profile-phone"
              type="tel"
              value={phone}
              onChange={(event) => {
                setPhone(event.target.value);
                setSavedNotice(false);
              }}
              placeholder="+1 (416) 555-0100"
              className="h-11 w-full rounded-sm border border-border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-focus"
              className="block font-display text-xs font-semibold text-ink"
            >
              Routine focus
            </label>
            <input
              id="profile-focus"
              type="text"
              value={routineFocus}
              onChange={(event) => {
                setRoutineFocus(event.target.value);
                setSavedNotice(false);
              }}
              placeholder="Daily foundations & hydration"
              className="h-11 w-full rounded-sm border border-border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-destructive">
            {error}
          </p>
        )}

        {savedNotice && (
          <p
            role="status"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-forest"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Concept profile details updated.</span>
          </p>
        )}

        <div>
          <Button
            type="submit"
            className="h-11 rounded-sm px-6 font-display text-xs font-medium shadow-none"
          >
            Save profile changes
          </Button>
        </div>
      </form>
    </div>
  );
}

export function AccountAddressesSection() {
  const { addresses, user, addAddress, removeAddress, setDefaultAddress } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [label, setLabel] = useState("");
  const [recipient, setRecipient] = useState(user?.fullName ?? "");
  const [street, setStreet] = useState("");
  const [unit, setUnit] = useState("");
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("ON");
  const [postalCode, setPostalCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const handleAddSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !label.trim() ||
      !recipient.trim() ||
      !street.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setFormError("Please complete label, recipient, street address, city, and postal code.");
      return;
    }

    addAddress({
      label: label.trim(),
      recipient: recipient.trim(),
      street: street.trim(),
      unit: unit.trim() || undefined,
      city: city.trim(),
      province: province.trim() || "ON",
      postalCode: postalCode.trim().toUpperCase(),
      country: "Canada",
    });

    setLabel("");
    setStreet("");
    setUnit("");
    setCity("");
    setPostalCode("");
    setFormError(null);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker mb-2">Delivery book</p>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">
            Saved shipping addresses
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Illustrative Canadian addresses for previewing delivery management. No shipments occur.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="h-10 shrink-0 rounded-sm border-border bg-card px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
        >
          <Plus className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          <span>{showAddForm ? "Cancel new address" : "Add shipping address"}</span>
        </Button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          noValidate
          className="space-y-4 border border-forest/35 bg-card p-6"
        >
          <h3 className="font-display text-base font-semibold text-ink">
            New illustrative address
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="addr-label"
                className="block font-display text-xs font-semibold text-ink"
              >
                Address label
              </label>
              <input
                id="addr-label"
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Home, Cottage, Office"
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="addr-recipient"
                className="block font-display text-xs font-semibold text-ink"
              >
                Recipient name
              </label>
              <input
                id="addr-recipient"
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Claire Mercer"
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="addr-street"
                className="block font-display text-xs font-semibold text-ink"
              >
                Street address
              </label>
              <input
                id="addr-street"
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="410 Queen Street West"
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="addr-unit"
                className="block font-display text-xs font-semibold text-ink"
              >
                Apartment / suite (optional)
              </label>
              <input
                id="addr-unit"
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Unit 2B"
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="addr-city"
                className="block font-display text-xs font-semibold text-ink"
              >
                City
              </label>
              <input
                id="addr-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Toronto"
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="addr-province"
                className="block font-display text-xs font-semibold text-ink"
              >
                Province
              </label>
              <input
                id="addr-province"
                type="text"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                placeholder="ON"
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="addr-postal"
                className="block font-display text-xs font-semibold text-ink"
              >
                Postal code
              </label>
              <input
                id="addr-postal"
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="M5V 2A6"
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {formError}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <Button
              type="submit"
              className="h-10 rounded-sm px-5 font-display text-xs font-medium shadow-none"
            >
              Save address
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAddForm(false)}
              className="h-10 rounded-sm border-border bg-transparent px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {addresses.map((address) => (
          <div
            key={address.id}
            className={cn(
              "flex flex-col justify-between border bg-card p-6",
              address.isDefault ? "border-forest" : "border-border",
            )}
          >
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-ink">
                  <MapPin className="h-4 w-4 text-earth" aria-hidden="true" />
                  <span>{address.label}</span>
                </p>
                {address.isDefault && (
                  <span className="font-display text-xs font-medium text-forest">Default</span>
                )}
              </div>

              <div className="mt-3 space-y-0.5 text-sm text-muted-foreground">
                <p className="text-ink">{address.recipient}</p>
                <p>
                  {address.street}
                  {address.unit ? `, ${address.unit}` : ""}
                </p>
                <p>
                  {address.city}, {address.province} {address.postalCode}
                </p>
                <p>{address.country}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
              {!address.isDefault && (
                <button
                  type="button"
                  onClick={() => setDefaultAddress(address.id)}
                  className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                >
                  Set as default
                </button>
              )}
              <button
                type="button"
                onClick={() => removeAddress(address.id)}
                aria-label={`Remove ${address.label} address`}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:underline"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OrderHistoryList({ orders }: { orders: DemoOrderRecord[] }) {
  if (orders.length === 0) {
    return (
      <div className="border border-border bg-card px-6 py-12 text-center sm:px-10">
        <Package className="mx-auto h-7 w-7 text-muted-foreground" aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">No demo orders yet.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          Completed demo checkouts will appear here automatically with itemized totals, delivery
          estimates, and confirmation links. No real payment is ever processed.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="h-11 rounded-sm px-6 font-display text-xs font-medium shadow-none"
          >
            <Link to="/shop">
              <span>Continue Shopping</span>
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
          >
            <Link to="/cart">Open Shopping Bag</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {orders.map((order) => {
        const unitCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

        return (
          <article key={order.id} className="border border-border bg-card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <p className="font-display text-base font-semibold tabular-nums text-ink">
                    {order.orderNumber}
                  </p>
                  <span
                    className={cn(
                      "font-display text-xs font-semibold",
                      order.isDemoCheckoutOrder ? "text-forest" : "text-earth",
                    )}
                  >
                    {order.statusLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {order.placedDate} · {order.deliveryMethod.label} · {order.shippingAddress.city},{" "}
                  {order.shippingAddress.province}
                </p>
              </div>

              <div className="text-right">
                <p className="font-display text-base font-semibold tabular-nums text-ink">
                  {formatExactCurrency(order.totals.total)}{" "}
                  <span className="font-sans text-xs font-normal text-muted-foreground">CAD</span>
                </p>
                <p className="text-xs tabular-nums text-muted-foreground">
                  {unitCount} {unitCount === 1 ? "item" : "items"}
                </p>
              </div>
            </div>

            <ul className="divide-y divide-border py-2">
              {order.items.map((item) => (
                <li
                  key={`${order.id}-${item.productId}-${item.cadence}`}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                >
                  <div>
                    <Link
                      to="/products/$slug"
                      params={{ slug: item.slug }}
                      className="font-display font-medium text-ink transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {item.format} · Qty <span className="tabular-nums">{item.quantity}</span> ·{" "}
                      {formatCadenceLabel(item.cadence)}
                    </p>
                  </div>
                  <span className="font-display text-sm font-medium tabular-nums text-ink">
                    {formatExactCurrency(item.unitPrice * item.quantity)} CAD
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
              <div className="space-y-0.5">
                <p>{order.summaryNote}</p>
                <p className="tabular-nums text-earth">{order.lotReference}</p>
              </div>
              <Button
                asChild
                variant="outline"
                className="h-9 rounded-sm border-border bg-background px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
              >
                <Link to="/order-confirmation/$orderId" params={{ orderId: order.id }}>
                  <span>View order</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function AccountOrdersSection() {
  const visibleOrders = useAccountOrders();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="section-kicker mb-2">Order archive preview</p>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">
            Illustrative order history
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Demo orders placed through checkout and illustrative archive records with itemized
            receipts and lot-record placeholders. No real charges or shipments exist.
          </p>
        </div>
      </div>

      <OrderHistoryList orders={visibleOrders} />
    </div>
  );
}

export function AccountSettingsSection() {
  const { settings, updateSettings, logout } = useAuth();
  const [savedNotice, setSavedNotice] = useState(false);

  const handleToggle = (
    key: "orderUpdatesEmail" | "journalNotesEmail" | "replenishmentReminders",
    value: boolean,
  ) => {
    updateSettings({ [key]: value });
    setSavedNotice(true);
  };

  const handleCadenceChange = (cadence: ReplenishmentCadence) => {
    updateSettings({ defaultCadence: cadence });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-6">
      <div className="border border-border bg-card p-6 sm:p-8">
        <p className="section-kicker mb-2">Preferences &amp; privacy</p>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">
          Account settings
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Manage quiet communication preferences and default purchasing cadence for this concept
          session.
        </p>

        <div className="mt-6 space-y-4 border-t border-border pt-6">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={settings.orderUpdatesEmail}
              onChange={(e) => handleToggle("orderUpdatesEmail", e.target.checked)}
              className="mt-1 h-4 w-4 rounded-sm border-border accent-forest"
            />
            <span>
              <span className="block font-display text-sm font-medium text-ink">
                Order &amp; lot documentation updates
              </span>
              <span className="text-xs text-muted-foreground">
                Receive plain-language shipping and batch record summaries in a live store.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={settings.journalNotesEmail}
              onChange={(e) => handleToggle("journalNotesEmail", e.target.checked)}
              className="mt-1 h-4 w-4 rounded-sm border-border accent-forest"
            />
            <span>
              <span className="block font-display text-sm font-medium text-ink">
                Monthly editorial journal essays
              </span>
              <span className="text-xs text-muted-foreground">
                Measured label literacy guides—no flash sale alerts or urgency countdowns.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={settings.replenishmentReminders}
              onChange={(e) => handleToggle("replenishmentReminders", e.target.checked)}
              className="mt-1 h-4 w-4 rounded-sm border-border accent-forest"
            />
            <span>
              <span className="block font-display text-sm font-medium text-ink">
                Advance replenishment reminders
              </span>
              <span className="text-xs text-muted-foreground">
                Preview notice 5 days before any optional recurring delivery date.
              </span>
            </span>
          </label>
        </div>

        <div className="mt-7 border-t border-border pt-6">
          <p className="font-display text-sm font-semibold text-ink">
            Default purchase format preference
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            One-time purchase is always respected as Ossaryn&apos;s default standard.
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                { id: "one-time" as const, label: "One-time sample (default)" },
                ...REPLENISHMENT_OPTIONS.map((opt) => ({ id: opt.id, label: opt.label })),
              ] as const
            ).map((option) => {
              const active = settings.defaultCadence === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCadenceChange(option.id)}
                  className={cn(
                    "min-h-10 rounded-sm border px-3.5 py-2 font-display text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    active
                      ? "border-forest bg-sage-wash/45 text-ink"
                      : "border-border bg-background text-muted-foreground hover:text-ink",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {savedNotice && (
            <p
              role="status"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-forest"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preferences saved to local concept session.</span>
            </p>
          )}
        </div>
      </div>

      <div className="border border-border bg-stone-wash/60 p-6">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
          <div className="space-y-3">
            <p className="font-display text-xs font-semibold text-ink">
              Frontend concept security boundary
            </p>
            <p className="text-xs leading-5 text-muted-foreground">
              This account experience runs locally in your browser to demonstrate storefront
              architecture. Passwords are never saved, no authentication tokens are issued, and
              signing out preserves your concept shopping bag so browsing stays uninterrupted.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={logout}
                className="h-10 rounded-sm border-border bg-card px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
              >
                <LogOut className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign out of concept account</span>
              </Button>
              <Link
                to="/forgot-password"
                className="inline-flex min-h-10 items-center gap-1 font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
              >
                <span>Preview password recovery</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
