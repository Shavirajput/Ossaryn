import { Link } from "@tanstack/react-router";

import { formatCadenceLabel, type CartLine } from "@/data/products";
import { formatExactCurrency, type DemoOrderTotals } from "@/lib/checkout";
import { MediaFrame } from "./media-frame";

type CheckoutOrderSummaryProps = {
  items: CartLine[];
  totals: DemoOrderTotals;
  deliveryLabel: string;
  deliveryEstimate: string;
  showEditBagLink?: boolean;
};

export function CheckoutOrderSummary({
  items,
  totals,
  deliveryLabel,
  deliveryEstimate,
  showEditBagLink = true,
}: CheckoutOrderSummaryProps) {
  const totalCount = items.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <aside
      aria-labelledby="checkout-summary-heading"
      className="border border-border bg-card p-6 sm:p-8 lg:sticky lg:top-24"
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <p className="section-kicker mb-1">Order summary</p>
          <h2 id="checkout-summary-heading" className="font-display text-xl font-semibold text-ink">
            {totalCount} {totalCount === 1 ? "item" : "items"}
          </h2>
        </div>

        {showEditBagLink && (
          <Link
            to="/cart"
            className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
          >
            Edit bag
          </Link>
        )}
      </div>

      <ul className="mt-5 divide-y divide-border border-y border-border">
        {items.map((line) => (
          <li
            key={`${line.product.id}-${line.cadence}`}
            className="grid grid-cols-[3.75rem_minmax(0,1fr)_auto] items-start gap-3.5 py-4"
          >
            <MediaFrame
              src={line.product.imageUrl}
              alt={line.product.imageAlt}
              fallbackTitle={line.product.name}
              aspectClassName="aspect-square"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-ink">
                {line.product.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {line.product.format} · {formatCadenceLabel(line.cadence)}
              </p>
              <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                Qty {line.quantity}
              </p>
            </div>
            <p className="font-display text-sm font-semibold tabular-nums text-ink">
              {formatExactCurrency(line.product.price * line.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-baseline justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="font-display font-medium tabular-nums text-ink">
            {formatExactCurrency(totals.subtotal)} CAD
          </dd>
        </div>

        {totals.discount > 0 && (
          <div className="flex items-baseline justify-between">
            <dt className="text-muted-foreground">
              Discount{totals.promoCode ? ` (${totals.promoCode})` : ""}
            </dt>
            <dd className="font-display font-medium tabular-nums text-forest">
              -{formatExactCurrency(totals.discount)} CAD
            </dd>
          </div>
        )}

        <div className="flex items-baseline justify-between gap-2">
          <dt className="text-muted-foreground">
            <span>{deliveryLabel}</span>
            <span className="block text-[11px] text-muted-foreground/85">{deliveryEstimate}</span>
          </dt>
          <dd className="font-display font-medium tabular-nums text-ink">
            {totals.shipping === 0
              ? "Complimentary"
              : `${formatExactCurrency(totals.shipping)} CAD`}
          </dd>
        </div>

        <div className="flex items-baseline justify-between">
          <dt className="text-muted-foreground">Estimated taxes (illustrative)</dt>
          <dd className="font-display font-medium tabular-nums text-ink">
            {formatExactCurrency(totals.tax)} CAD
          </dd>
        </div>

        <div className="flex items-baseline justify-between border-t border-border pt-3.5">
          <dt className="font-display font-semibold text-ink">Total amount</dt>
          <dd className="font-display text-xl font-semibold tabular-nums text-ink">
            {formatExactCurrency(totals.total)}{" "}
            <span className="font-sans text-xs font-normal text-muted-foreground">CAD</span>
          </dd>
        </div>
      </dl>

      <p className="mt-4 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
        Illustrative CAD totals only. Demo checkout creates a local preview record and never charges
        a payment method.
      </p>
    </aside>
  );
}
