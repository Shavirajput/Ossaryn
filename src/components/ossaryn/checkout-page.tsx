import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  Lock,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useStorefront } from "@/context/storefront-context";
import {
  COUNTRY_OPTIONS,
  DELIVERY_OPTIONS,
  calculateOrderTotals,
  calculateShippingCost,
  formatExactCurrency,
  getDeliveryOption,
  validateContactAndShipping,
  validatePaymentSection,
  type CheckoutFieldErrors,
  type CheckoutFormValues,
  type DeliveryMethodId,
  type PaymentMethodId,
} from "@/lib/checkout";
import { cn } from "@/lib/utils";
import { CheckoutSelectField, CheckoutTextField } from "./checkout-field";
import { CheckoutOrderSummary } from "./checkout-order-summary";

type CheckoutStepId = "shipping" | "delivery" | "payment" | "review";

const CHECKOUT_STEPS: { id: CheckoutStepId; number: string; label: string }[] = [
  { id: "shipping", number: "01", label: "Contact & Shipping" },
  { id: "delivery", number: "02", label: "Delivery" },
  { id: "payment", number: "03", label: "Payment (Demo)" },
  { id: "review", number: "04", label: "Review Order" },
];

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, promoCode, hasHydrated, placeDemoOrder } = useStorefront();
  const { user, addresses } = useAuth();

  const [step, setStep] = useState<CheckoutStepId>("shipping");
  const [values, setValues] = useState<CheckoutFormValues>({
    contact: {
      fullName: "",
      email: "",
      phone: "",
    },
    shipping: {
      street: "",
      apartment: "",
      city: "",
      province: "",
      postalCode: "",
      country: "Canada",
    },
    deliveryMethod: "standard",
    payment: {
      method: "card",
      cardholderName: "",
      paypalEmail: "",
    },
  });
  const [errors, setErrors] = useState<CheckoutFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [hasPrefilledFromAccount, setHasPrefilledFromAccount] = useState(false);

  const defaultAddress = addresses.find((addr) => addr.isDefault) ?? addresses[0];

  // Gently prefill empty fields when an authenticated user opens checkout.
  useEffect(() => {
    if (!user || hasPrefilledFromAccount) return;
    setValues((current) => {
      const hasTypedAnything =
        current.contact.fullName || current.contact.email || current.shipping.street;
      if (hasTypedAnything) return current;
      return {
        ...current,
        contact: {
          fullName: user.fullName,
          email: user.email,
          phone: user.phone || current.contact.phone,
        },
        shipping: defaultAddress
          ? {
              street: defaultAddress.street,
              apartment: defaultAddress.unit ?? "",
              city: defaultAddress.city,
              province: defaultAddress.province,
              postalCode: defaultAddress.postalCode,
              country: defaultAddress.country || "Canada",
            }
          : current.shipping,
        payment: {
          ...current.payment,
          cardholderName: user.fullName,
          paypalEmail: user.email,
        },
      };
    });
    setHasPrefilledFromAccount(true);
  }, [user, defaultAddress, hasPrefilledFromAccount]);

  const totals = calculateOrderTotals(cartSubtotal, values.deliveryMethod, promoCode);
  const selectedDeliveryOption = getDeliveryOption(values.deliveryMethod);
  const currentStepIndex = CHECKOUT_STEPS.findIndex((item) => item.id === step);

  const updateContact = (field: keyof CheckoutFormValues["contact"], next: string) => {
    setValues((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: next },
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const updateShipping = (field: keyof CheckoutFormValues["shipping"], next: string) => {
    setValues((prev) => ({
      ...prev,
      shipping: { ...prev.shipping, [field]: next },
    }));
    if (field !== "apartment" && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const updatePayment = (field: keyof CheckoutFormValues["payment"], next: string) => {
    setValues((prev) => ({
      ...prev,
      payment: {
        ...prev.payment,
        [field]: field === "method" ? (next as PaymentMethodId) : next,
      },
    }));
    if (field === "cardholderName" || field === "paypalEmail") {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleContinueFromShipping = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactAndShipping(values.contact, values.shipping);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Seed demo payment helper names if still empty so reviewing feels smooth.
    setValues((prev) => ({
      ...prev,
      payment: {
        ...prev.payment,
        cardholderName: prev.payment.cardholderName || prev.contact.fullName,
        paypalEmail: prev.payment.paypalEmail || prev.contact.email,
      },
    }));
    setStep("delivery");
  };

  const handleContinueFromDelivery = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStep("payment");
  };

  const handleContinueFromPayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validatePaymentSection(values.payment);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep("review");
  };

  const handlePlaceOrder = () => {
    setSubmitError(null);

    const shippingErrors = validateContactAndShipping(values.contact, values.shipping);
    if (Object.keys(shippingErrors).length > 0) {
      setErrors(shippingErrors);
      setStep("shipping");
      return;
    }

    const paymentErrors = validatePaymentSection(values.payment);
    if (Object.keys(paymentErrors).length > 0) {
      setErrors(paymentErrors);
      setStep("payment");
      return;
    }

    setIsPlacingOrder(true);
    try {
      const order = placeDemoOrder(values);
      void navigate({
        to: "/order-confirmation/$orderId",
        params: { orderId: order.id },
      });
    } catch (error) {
      setIsPlacingOrder(false);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to create the demo order. Please review your bag and try again.",
      );
    }
  };

  return (
    <div className="bg-background">
      {/* Editorial Checkout Header */}
      <section aria-labelledby="checkout-page-heading" className="border-b border-border bg-ivory">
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
            <Link
              to="/cart"
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Shopping Bag
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              Checkout
            </span>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker mb-2">Demo checkout flow · No payment processed</p>
              <h1
                id="checkout-page-heading"
                className="font-display text-4xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-5xl"
              >
                Checkout
              </h1>
            </div>

            <Link
              to="/cart"
              className="inline-flex min-h-10 items-center gap-2 font-display text-xs font-medium text-forest transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to shopping bag</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="page-container">
          {!hasHydrated ? (
            <div
              role="status"
              className="flex items-center justify-center gap-3 border border-border bg-card px-6 py-16 text-sm text-muted-foreground"
            >
              <Loader2 className="h-4 w-4 animate-spin text-forest" aria-hidden="true" />
              <span>Loading your shopping bag...</span>
            </div>
          ) : cart.length === 0 ? (
            <div className="border border-border bg-card px-6 py-16 text-center">
              <ShoppingBag className="mx-auto h-9 w-9 text-sage" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl font-semibold text-ink">
                Your shopping bag is empty.
              </h2>
              <p className="mx-auto mt-2.5 max-w-md text-sm leading-6 text-muted-foreground">
                Add at least one illustrative Ossaryn product to preview our multi-step checkout and
                order confirmation experience.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="h-11 rounded-sm px-6 font-display text-xs font-medium shadow-none whitespace-nowrap"
                >
                  <Link to="/shop">
                    <span>Continue Shopping</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
                >
                  <Link to="/cart">View Shopping Bag</Link>
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Multi-Step Progress Navigation */}
              <nav aria-label="Checkout progress" className="mb-10 border-b border-border pb-6">
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {CHECKOUT_STEPS.map((item, idx) => {
                    const isCurrent = item.id === step;
                    const isCompleted = idx < currentStepIndex;
                    const canJump = isCompleted;

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          disabled={!canJump && !isCurrent}
                          aria-current={isCurrent ? "step" : undefined}
                          onClick={() => {
                            if (canJump) setStep(item.id);
                          }}
                          className={cn(
                            "flex w-full items-center gap-3 border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                            isCurrent
                              ? "border-forest bg-card text-ink"
                              : isCompleted
                                ? "border-border bg-sage-wash/35 text-ink hover:border-forest/50"
                                : "border-border/70 bg-background text-muted-foreground opacity-75",
                          )}
                        >
                          <span
                            className={cn(
                              "inline-flex h-6 w-6 shrink-0 items-center justify-center font-display text-xs font-semibold tabular-nums",
                              isCurrent
                                ? "bg-primary text-primary-foreground"
                                : isCompleted
                                  ? "bg-forest/15 text-forest"
                                  : "bg-stone-wash text-muted-foreground",
                            )}
                          >
                            {isCompleted ? (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              item.number
                            )}
                          </span>
                          <span className="font-display text-xs font-semibold whitespace-nowrap">
                            {item.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-12">
                {/* Active Step Panel */}
                <div className="min-w-0">
                  {step === "shipping" && (
                    <form
                      onSubmit={handleContinueFromShipping}
                      noValidate
                      className="space-y-8 border border-border bg-card p-6 sm:p-8"
                    >
                      {/* Contact Information */}
                      <fieldset className="space-y-5">
                        <legend className="w-full border-b border-border pb-3">
                          <span className="section-kicker block">Step 1 · Contact information</span>
                          <span className="mt-1 block font-display text-xl font-semibold text-ink">
                            Who is this demo order for?
                          </span>
                        </legend>

                        <CheckoutTextField
                          id="checkout-full-name"
                          label="Full name"
                          value={values.contact.fullName}
                          onChange={(val) => updateContact("fullName", val)}
                          placeholder="Claire Mercer"
                          autoComplete="name"
                          required
                          error={errors.fullName}
                        />

                        <div className="grid gap-5 sm:grid-cols-2">
                          <CheckoutTextField
                            id="checkout-email"
                            label="Email"
                            type="email"
                            value={values.contact.email}
                            onChange={(val) => updateContact("email", val)}
                            placeholder="name@example.com"
                            autoComplete="email"
                            required
                            error={errors.email}
                          />

                          <CheckoutTextField
                            id="checkout-phone"
                            label="Phone number"
                            type="tel"
                            value={values.contact.phone}
                            onChange={(val) => updateContact("phone", val)}
                            placeholder="+1 (416) 555-0148"
                            autoComplete="tel"
                            required
                            error={errors.phone}
                          />
                        </div>
                      </fieldset>

                      {/* Shipping Address */}
                      <fieldset className="space-y-5 border-t border-border pt-7">
                        <legend className="w-full pb-1">
                          <span className="section-kicker block">Shipping address</span>
                          <span className="mt-1 block font-display text-xl font-semibold text-ink">
                            Where should the illustrative parcel be addressed?
                          </span>
                        </legend>

                        <CheckoutTextField
                          id="checkout-street"
                          label="Street address"
                          value={values.shipping.street}
                          onChange={(val) => updateShipping("street", val)}
                          placeholder="214 Ossington Avenue"
                          autoComplete="address-line1"
                          required
                          error={errors.street}
                        />

                        <CheckoutTextField
                          id="checkout-apartment"
                          label="Apartment / Suite"
                          optionalLabel
                          value={values.shipping.apartment}
                          onChange={(val) => updateShipping("apartment", val)}
                          placeholder="Suite 402"
                          autoComplete="address-line2"
                        />

                        <div className="grid gap-5 sm:grid-cols-2">
                          <CheckoutTextField
                            id="checkout-city"
                            label="City"
                            value={values.shipping.city}
                            onChange={(val) => updateShipping("city", val)}
                            placeholder="Toronto"
                            autoComplete="address-level2"
                            required
                            error={errors.city}
                          />

                          <CheckoutTextField
                            id="checkout-province"
                            label="Province / State"
                            value={values.shipping.province}
                            onChange={(val) => updateShipping("province", val)}
                            placeholder="ON"
                            autoComplete="address-level1"
                            required
                            error={errors.province}
                          />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <CheckoutTextField
                            id="checkout-postal"
                            label="Postal / ZIP code"
                            value={values.shipping.postalCode}
                            onChange={(val) => updateShipping("postalCode", val)}
                            placeholder={
                              values.shipping.country === "United States" ? "10012" : "M6J 2Z9"
                            }
                            autoComplete="postal-code"
                            required
                            error={errors.postalCode}
                          />

                          <CheckoutSelectField
                            id="checkout-country"
                            label="Country"
                            value={values.shipping.country}
                            onChange={(val) => updateShipping("country", val)}
                            options={COUNTRY_OPTIONS}
                            error={errors.country}
                          />
                        </div>
                      </fieldset>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                        <Link
                          to="/cart"
                          className="inline-flex min-h-10 items-center gap-1.5 font-display text-xs font-medium text-muted-foreground hover:text-ink"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Back to bag</span>
                        </Link>
                        <Button
                          type="submit"
                          size="lg"
                          className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none whitespace-nowrap"
                        >
                          <span>Continue to delivery</span>
                          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </form>
                  )}

                  {step === "delivery" && (
                    <form
                      onSubmit={handleContinueFromDelivery}
                      className="space-y-7 border border-border bg-card p-6 sm:p-8"
                    >
                      <fieldset className="space-y-4">
                        <legend className="w-full border-b border-border pb-3">
                          <span className="section-kicker block">Step 2 · Delivery method</span>
                          <span className="mt-1 block font-display text-xl font-semibold text-ink">
                            Select an illustrative shipping speed.
                          </span>
                        </legend>

                        <div className="space-y-3 pt-2">
                          {DELIVERY_OPTIONS.map((option) => {
                            const selected = values.deliveryMethod === option.id;
                            const discountedSubtotal = Math.max(
                              0,
                              totals.subtotal - totals.discount,
                            );
                            const cost = calculateShippingCost(discountedSubtotal, option.id);

                            return (
                              <label
                                key={option.id}
                                className={cn(
                                  "flex cursor-pointer items-start justify-between gap-4 border p-5 transition-colors",
                                  selected
                                    ? "border-forest bg-sage-wash/35"
                                    : "border-border bg-background hover:border-forest/40",
                                )}
                              >
                                <span className="flex items-start gap-3">
                                  <input
                                    type="radio"
                                    name="delivery-method"
                                    value={option.id}
                                    checked={selected}
                                    onChange={() =>
                                      setValues((prev) => ({
                                        ...prev,
                                        deliveryMethod: option.id as DeliveryMethodId,
                                      }))
                                    }
                                    className="mt-1 h-4 w-4 accent-forest"
                                  />
                                  <span>
                                    <span className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
                                      <Truck className="h-4 w-4 text-earth" aria-hidden="true" />
                                      <span>{option.label}</span>
                                    </span>
                                    <span className="mt-1 block text-xs font-medium text-forest">
                                      {option.estimate}
                                    </span>
                                    <span className="mt-1.5 block text-xs leading-5 text-muted-foreground">
                                      {option.description}
                                    </span>
                                  </span>
                                </span>

                                <span className="shrink-0 font-display text-sm font-semibold tabular-nums text-ink">
                                  {cost === 0
                                    ? "Complimentary"
                                    : `${formatExactCurrency(cost)} CAD`}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setStep("shipping")}
                          className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                        >
                          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                          <span>Back to shipping</span>
                        </Button>
                        <Button
                          type="submit"
                          size="lg"
                          className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none whitespace-nowrap"
                        >
                          <span>Continue to payment</span>
                          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </form>
                  )}

                  {step === "payment" && (
                    <form
                      onSubmit={handleContinueFromPayment}
                      noValidate
                      className="space-y-7 border border-border bg-card p-6 sm:p-8"
                    >
                      <div className="border-b border-border pb-3">
                        <p className="section-kicker">Step 3 · Payment method (demo interface)</p>
                        <h2 className="mt-1 font-display text-xl font-semibold text-ink">
                          Choose a simulated payment preview.
                        </h2>
                      </div>

                      <div className="flex items-start gap-3 border border-border bg-stone-wash/65 p-4 text-xs leading-5 text-ink/90">
                        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                        <p>
                          <span className="font-semibold">Payments are not processed.</span> This
                          storefront is a frontend demonstration. Do not enter real credit card
                          numbers—no payment gateway is connected and no charge occurs.
                        </p>
                      </div>

                      <fieldset className="space-y-3">
                        <legend className="sr-only">Demo payment method</legend>

                        {/* Credit / Debit Card (Demo) */}
                        <div
                          className={cn(
                            "border transition-colors",
                            values.payment.method === "card"
                              ? "border-forest bg-sage-wash/25"
                              : "border-border bg-background",
                          )}
                        >
                          <label className="flex cursor-pointer items-center justify-between gap-3 p-5">
                            <span className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="payment-method"
                                value="card"
                                checked={values.payment.method === "card"}
                                onChange={() => updatePayment("method", "card")}
                                className="h-4 w-4 accent-forest"
                              />
                              <CreditCard className="h-4 w-4 text-earth" aria-hidden="true" />
                              <span className="font-display text-sm font-semibold text-ink">
                                Credit / Debit Card (demo interface)
                              </span>
                            </span>
                            <span className="text-xs text-muted-foreground">No charge</span>
                          </label>

                          {values.payment.method === "card" && (
                            <div className="space-y-4 border-t border-border bg-card px-5 py-5">
                              <CheckoutTextField
                                id="checkout-cardholder-name"
                                label="Name on demo card"
                                value={values.payment.cardholderName}
                                onChange={(val) => updatePayment("cardholderName", val)}
                                placeholder="Claire Mercer"
                                required
                                error={errors.cardholderName}
                              />

                              <div className="grid gap-4 sm:grid-cols-[1fr_auto] border border-border bg-stone-wash/50 p-4 text-xs">
                                <div>
                                  <p className="font-display font-semibold text-ink">
                                    Synthetic test card preloaded
                                  </p>
                                  <p className="mt-1 tabular-nums text-muted-foreground">
                                    Demo Visa ···· ···· ···· 4242 · Exp 12/29
                                  </p>
                                </div>
                                <p className="text-forest font-medium self-center">
                                  Test mode only
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* PayPal (Demo) */}
                        <div
                          className={cn(
                            "border transition-colors",
                            values.payment.method === "paypal"
                              ? "border-forest bg-sage-wash/25"
                              : "border-border bg-background",
                          )}
                        >
                          <label className="flex cursor-pointer items-center justify-between gap-3 p-5">
                            <span className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="payment-method"
                                value="paypal"
                                checked={values.payment.method === "paypal"}
                                onChange={() => updatePayment("method", "paypal")}
                                className="h-4 w-4 accent-forest"
                              />
                              <Wallet className="h-4 w-4 text-earth" aria-hidden="true" />
                              <span className="font-display text-sm font-semibold text-ink">
                                PayPal (demo interface)
                              </span>
                            </span>
                            <span className="text-xs text-muted-foreground">No redirect</span>
                          </label>

                          {values.payment.method === "paypal" && (
                            <div className="space-y-3 border-t border-border bg-card px-5 py-5">
                              <CheckoutTextField
                                id="checkout-paypal-email"
                                label="PayPal email (demo preview)"
                                type="email"
                                value={values.payment.paypalEmail}
                                onChange={(val) => updatePayment("paypalEmail", val)}
                                placeholder="name@example.com"
                                required
                                error={errors.paypalEmail}
                                hint="Used strictly to label your local demo order record. No PayPal sign-in or billing occurs."
                              />
                            </div>
                          )}
                        </div>
                      </fieldset>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setStep("delivery")}
                          className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                        >
                          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                          <span>Back to delivery</span>
                        </Button>
                        <Button
                          type="submit"
                          size="lg"
                          className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none whitespace-nowrap"
                        >
                          <span>Review order</span>
                          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </form>
                  )}

                  {step === "review" && (
                    <div className="space-y-7 border border-border bg-card p-6 sm:p-8">
                      <div className="border-b border-border pb-3">
                        <p className="section-kicker">Step 4 · Order review</p>
                        <h2 className="mt-1 font-display text-xl font-semibold text-ink">
                          Confirm your demo order details.
                        </h2>
                        <p className="mt-1.5 text-sm text-muted-foreground">
                          Inspect every section below before placing your local concept order. You
                          can edit any step without losing entered details.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {/* Contact review */}
                        <div className="border border-border bg-background p-5">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-ink">
                              Contact information
                            </h3>
                            <button
                              type="button"
                              onClick={() => setStep("shipping")}
                              aria-label="Edit contact information"
                              className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                            >
                              Edit
                            </button>
                          </div>
                          <dl className="mt-3 space-y-1 text-xs leading-5 text-muted-foreground">
                            <dt className="sr-only">Full name</dt>
                            <dd className="font-medium text-ink">{values.contact.fullName}</dd>
                            <dt className="sr-only">Email</dt>
                            <dd>{values.contact.email}</dd>
                            <dt className="sr-only">Phone</dt>
                            <dd>{values.contact.phone}</dd>
                          </dl>
                        </div>

                        {/* Shipping review */}
                        <div className="border border-border bg-background p-5">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-ink">
                              Shipping address
                            </h3>
                            <button
                              type="button"
                              onClick={() => setStep("shipping")}
                              aria-label="Edit shipping address"
                              className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                            >
                              Edit
                            </button>
                          </div>
                          <address className="mt-3 space-y-1 text-xs not-italic leading-5 text-muted-foreground">
                            <p className="font-medium text-ink">
                              {values.shipping.street}
                              {values.shipping.apartment ? `, ${values.shipping.apartment}` : ""}
                            </p>
                            <p>
                              {values.shipping.city}, {values.shipping.province}{" "}
                              {values.shipping.postalCode.toUpperCase()}
                            </p>
                            <p>{values.shipping.country}</p>
                          </address>
                        </div>

                        {/* Delivery review */}
                        <div className="border border-border bg-background p-5">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-ink">
                              Delivery method
                            </h3>
                            <button
                              type="button"
                              onClick={() => setStep("delivery")}
                              aria-label="Edit delivery method"
                              className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                            >
                              Edit
                            </button>
                          </div>
                          <p className="mt-3 text-xs font-medium text-ink">
                            {selectedDeliveryOption.label} ·{" "}
                            <span className="tabular-nums">
                              {totals.shipping === 0
                                ? "Complimentary"
                                : `${formatExactCurrency(totals.shipping)} CAD`}
                            </span>
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {selectedDeliveryOption.estimate}
                          </p>
                        </div>

                        {/* Payment review */}
                        <div className="border border-border bg-background p-5">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-ink">
                              Payment method (Demo)
                            </h3>
                            <button
                              type="button"
                              onClick={() => setStep("payment")}
                              aria-label="Edit payment method"
                              className="font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                            >
                              Edit
                            </button>
                          </div>
                          <p className="mt-3 text-xs font-medium text-ink">
                            {values.payment.method === "card"
                              ? "Credit / Debit Card (Demo)"
                              : "PayPal (Demo)"}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {values.payment.method === "card"
                              ? `Demo test card ···· 4242 (${values.payment.cardholderName})`
                              : values.payment.paypalEmail}
                          </p>
                        </div>
                      </div>

                      <div className="border border-border bg-stone-wash/60 p-4 text-xs leading-5 text-muted-foreground">
                        Confirming below creates a local demo order record saved in your browser so
                        you can inspect the confirmation screen and order history. No real charge or
                        shipment takes place.
                      </div>

                      {submitError && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {submitError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setStep("payment")}
                          className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                        >
                          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                          <span>Back to payment</span>
                        </Button>
                        <Button
                          type="button"
                          size="lg"
                          disabled={isPlacingOrder}
                          onClick={handlePlaceOrder}
                          className="h-12 rounded-sm px-7 font-display text-sm font-medium shadow-none whitespace-nowrap"
                        >
                          {isPlacingOrder ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                              <span>Creating demo order...</span>
                            </>
                          ) : (
                            <>
                              <span>Place demo order</span>
                              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sticky Order Summary Sidebar */}
                <CheckoutOrderSummary
                  items={cart}
                  totals={totals}
                  deliveryLabel={selectedDeliveryOption.label}
                  deliveryEstimate={selectedDeliveryOption.estimate}
                />
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
