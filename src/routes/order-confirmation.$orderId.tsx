import { createFileRoute } from "@tanstack/react-router";

import { OrderConfirmationPage } from "@/components/ossaryn/order-confirmation-page";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";

export const Route = createFileRoute("/order-confirmation/$orderId")({
  head: ({ params }) => ({
    meta: [
      { title: `Order ${params.orderId} Confirmed | Ossaryn Nutrition & Wellness` },
      {
        name: "description",
        content:
          "Review your Ossaryn demo order confirmation, ordered products, illustrative delivery estimate, and itemized receipt.",
      },
    ],
  }),
  component: OrderConfirmationRouteComponent,
});

function OrderConfirmationRouteComponent() {
  const { orderId } = Route.useParams();

  return (
    <StorefrontShell>
      <OrderConfirmationPage orderId={orderId} />
    </StorefrontShell>
  );
}
