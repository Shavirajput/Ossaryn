import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useStorefront } from "@/context/storefront-context";
import { formatCadenceLabel } from "@/data/products";
import { formatExactCurrency } from "@/lib/checkout";

type OrderConfirmationPageProps = {
  orderId: string;
};

export function OrderConfirmationPage({ orderId }: OrderConfirmationPageProps) {
  const { getOrderById, hasHydrated } = useStorefront();
  const order = getOrderById(orderId);

  if (!hasHydrated && !order) {
    return (
      <div className="bg-background">
        <section className="section-spacing">
          <div className="page-container max-w-2xl">
            <div
              role="status"
              aria-live="polite"
              className="border border-border bg-card p-8 text-center sm:p-12"
            >
              <p className="section-kicker mb-2">Order confirmation</p>
              <h1 className="font-display text-2xl font-semibold text-ink">
                Loading your demo order record…
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Checking your local concept session for order{" "}
                <span className="font-medium tabular-nums text-ink">{orderId}</span>.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-background">
        <section className="border-b border-border bg-ivory">
          <div className="page-container py-12 sm:py-16">
            <p className="section-kicker mb-2">Order lookup</p>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Order record not found.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              We could not find a demo order matching{" "}
              <span className="font-medium tabular-nums text-ink">{orderId}</span> in this browser
              session. Demo orders are stored locally in your browser and are not transmitted to an
              external server.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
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
                className="h-11 rounded-sm border-border bg-card px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
              >
                <Link to="/account" search={{ tab: "orders" }}>
                  <span>View My Orders</span>
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const firstName = order.contact.fullName.trim().split(/\s+/)[0] || "there";
  const totalUnits = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-background">
      {/* Editorial Confirmation Header */}
      <section aria-labelledby="confirmation-heading" className="border-b border-border bg-ivory">
        <div className="page-container py-10 sm:py-14">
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
            <Link
              to="/account"
              search={{ tab: "orders" }}
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Orders
            </Link>
            <span aria-hidden="true">/</span>
            <span className="tabular-nums text-ink" aria-current="page">
              {order.orderNumber}
            </span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 text-forest">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="section-kicker text-forest">Order confirmed · Demo preview</span>
              </div>
              <h1
                id="confirmation-heading"
                className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-4xl"
              >
                Thank you, {firstName}. Your demo order is recorded.
              </h1>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                A confirmation record for{" "}
                <span className="font-medium text-ink">{order.contact.email}</span> has been saved
                to your local browser session. This storefront is a concept preview—no payment was
                processed and no physical parcel will ship.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="h-11 rounded-sm px-6 font-display text-xs font-medium shadow-none whitespace-nowrap"
              >
                <Link to="/shop">
                  <span>Continue Shopping</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-sm border-border bg-card px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
              >
                <Link to="/account" search={{ tab: "orders" }}>
                  <ClipboardList className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  <span>View My Orders</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Order Metadata Strip */}
          <dl className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-muted-foreground">Order ID</dt>
              <dd className="mt-1 font-display text-base font-semibold tabular-nums text-ink">
                {order.orderNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Order date</dt>
              <dd className="mt-1 font-display text-base font-semibold text-ink">
                {order.placedDate}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Order status</dt>
              <dd className="mt-1 font-display text-base font-semibold text-forest">
                {order.statusLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Illustrative lot record</dt>
              <dd className="mt-1 font-display text-base font-semibold tabular-nums text-earth">
                {order.lotReference}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Order Details & Summary */}
      <section className="section-spacing bg-background">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
            {/* Left column: Products & Fulfillment */}
            <div className="space-y-8">
              {/* Ordered Products */}
              <div className="border border-border bg-card p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-forest" aria-hidden="true" />
                    <h2 className="font-display text-xl font-semibold text-ink">
                      Ordered products
                    </h2>
                  </div>
                  <p className="text-xs tabular-nums text-muted-foreground">
                    {totalUnits} {totalUnits === 1 ? "item" : "items"}
                  </p>
                </div>

                <ul className="divide-y divide-border">
                  {order.items.map((item) => (
                    <li
                      key={`${order.id}-${item.productId}-${item.cadence}`}
                      className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
                    >
                      <Link
                        to="/products/$slug"
                        params={{ slug: item.slug }}
                        className="block h-20 w-20 shrink-0 overflow-hidden border border-border bg-stone-wash focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <Link
                          to="/products/$slug"
                          params={{ slug: item.slug }}
                          className="font-display text-base font-semibold text-ink transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.format} · {formatCadenceLabel(item.cadence)}
                        </p>
                        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                          Qty {item.quantity} × {formatExactCurrency(item.unitPrice)} CAD
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="font-display text-sm font-semibold tabular-nums text-ink">
                          {formatExactCurrency(item.unitPrice * item.quantity)} CAD
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fulfillment & Payment Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="border border-border bg-card p-6">
                  <div className="flex items-center gap-2 border-b border-border pb-3">
                    <MapPin className="h-4 w-4 text-earth" aria-hidden="true" />
                    <h2 className="font-display text-base font-semibold text-ink">
                      Shipping address
                    </h2>
                  </div>
                  <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                    <p className="font-medium text-ink">{order.contact.fullName}</p>
                    <p>
                      {order.shippingAddress.street}
                      {order.shippingAddress.apartment
                        ? `, ${order.shippingAddress.apartment}`
                        : ""}
                    </p>
                    <p>
                      {order.shippingAddress.city}, {order.shippingAddress.province}{" "}
                      {order.shippingAddress.postalCode}
                    </p>
                    <p>{order.shippingAddress.country}</p>
                  </div>
                  <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                    <p>{order.contact.email}</p>
                    <p className="mt-0.5 tabular-nums">{order.contact.phone}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="border border-border bg-card p-6">
                    <div className="flex items-center gap-2 border-b border-border pb-3">
                      <Truck className="h-4 w-4 text-forest" aria-hidden="true" />
                      <h2 className="font-display text-base font-semibold text-ink">
                        Delivery estimate
                      </h2>
                    </div>
                    <div className="mt-4 space-y-1 text-sm">
                      <p className="font-medium text-ink">{order.deliveryMethod.label}</p>
                      <p className="text-muted-foreground">{order.deliveryMethod.estimate}</p>
                      <p className="pt-1 text-xs font-medium tabular-nums text-forest">
                        {order.deliveryMethod.cost === 0
                          ? "Complimentary standard shipping"
                          : `${formatExactCurrency(order.deliveryMethod.cost)} CAD`}
                      </p>
                    </div>
                  </div>

                  <div className="border border-border bg-card p-6">
                    <div className="flex items-center gap-2 border-b border-border pb-3">
                      <CreditCard className="h-4 w-4 text-earth" aria-hidden="true" />
                      <h2 className="font-display text-base font-semibold text-ink">
                        Payment method (demo)
                      </h2>
                    </div>
                    <div className="mt-4 space-y-1 text-sm">
                      <p className="font-medium text-ink">{order.paymentMethod.label}</p>
                      <p className="text-xs text-muted-foreground">{order.paymentMethod.summary}</p>
                      <p className="pt-1 text-xs text-earth">
                        Demo checkout only · No payment was processed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Itemized Total & Next Actions */}
            <aside aria-label="Order total summary" className="space-y-6 lg:sticky lg:top-24">
              <div className="border border-border bg-ivory p-6 sm:p-7">
                <p className="section-kicker mb-2">Order total</p>
                <h2 className="font-display text-xl font-semibold text-ink">
                  Illustrative receipt
                </h2>

                <dl className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="font-medium tabular-nums text-ink">
                      {formatExactCurrency(order.totals.subtotal)} CAD
                    </dd>
                  </div>

                  {order.totals.discount > 0 && (
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-forest">
                        Discount{order.totals.promoCode ? ` (${order.totals.promoCode})` : ""}
                      </dt>
                      <dd className="font-medium tabular-nums text-forest">
                        −{formatExactCurrency(order.totals.discount)} CAD
                      </dd>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-muted-foreground">{order.deliveryMethod.label}</dt>
                    <dd className="font-medium tabular-nums text-ink">
                      {order.totals.shipping === 0
                        ? "Complimentary"
                        : `${formatExactCurrency(order.totals.shipping)} CAD`}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-muted-foreground">Estimated tax (13% illustrative)</dt>
                    <dd className="font-medium tabular-nums text-ink">
                      {formatExactCurrency(order.totals.tax)} CAD
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 border-t border-border pt-4">
                    <dt className="font-display text-base font-semibold text-ink">Total</dt>
                    <dd className="font-display text-xl font-semibold tabular-nums text-ink">
                      {formatExactCurrency(order.totals.total)} CAD
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-2.5 border-t border-border pt-6">
                  <Button
                    asChild
                    className="h-11 w-full rounded-sm font-display text-xs font-medium shadow-none"
                  >
                    <Link to="/shop">
                      <span>Continue Shopping</span>
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 w-full rounded-sm border-border bg-card font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                  >
                    <Link to="/account" search={{ tab: "orders" }}>
                      <span>View My Orders</span>
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="border border-border bg-stone-wash/50 p-5 text-xs leading-5 text-muted-foreground">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p className="font-display font-semibold text-ink">
                      Transparency &amp; support
                    </p>
                    <p>{order.summaryNote}</p>
                    <p className="pt-1">
                      Review our{" "}
                      <Link
                        to="/shipping-returns"
                        className="font-medium text-forest underline underline-offset-4 hover:text-ink"
                      >
                        Shipping &amp; Returns guide
                      </Link>{" "}
                      or{" "}
                      <Link
                        to="/contact"
                        className="font-medium text-forest underline underline-offset-4 hover:text-ink"
                      >
                        contact our care team
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
