import type { CartLine, ReplenishmentCadence } from "@/data/products";
import { validateEmail } from "@/lib/auth-validation";

export type DeliveryMethodId = "standard" | "express";
export type PaymentMethodId = "card" | "paypal";

export type DeliveryOption = {
  id: DeliveryMethodId;
  label: string;
  estimate: string;
  description: string;
  baseCost: number;
  freeThreshold?: number;
};

export const FREE_STANDARD_SHIPPING_THRESHOLD = 75;
export const ILLUSTRATIVE_TAX_RATE = 0.13;

export const DEMO_PROMO_CODES: Record<string, { code: string; label: string; rate: number }> = {
  WELLNESS10: {
    code: "WELLNESS10",
    label: "10% illustrative welcome preview",
    rate: 0.1,
  },
  OSSARYN15: {
    code: "OSSARYN15",
    label: "15% illustrative concept preview",
    rate: 0.15,
  },
};

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "standard",
    label: "Standard shipping",
    estimate: "3–5 business days (illustrative)",
    description:
      "Tracked parcel delivery modeled across Canada. Complimentary on illustrative orders of $75 CAD or more.",
    baseCost: 8,
    freeThreshold: FREE_STANDARD_SHIPPING_THRESHOLD,
  },
  {
    id: "express",
    label: "Express shipping",
    estimate: "1–2 business days (illustrative)",
    description:
      "Priority tracked air courier preview for time-sensitive deliveries with protective glass inserts.",
    baseCost: 18,
  },
];

export const COUNTRY_OPTIONS = ["Canada", "United States"] as const;

export type CheckoutContactValues = {
  fullName: string;
  email: string;
  phone: string;
};

export type CheckoutShippingValues = {
  street: string;
  apartment: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
};

export type CheckoutPaymentValues = {
  method: PaymentMethodId;
  cardholderName: string;
  paypalEmail: string;
};

export type CheckoutFormValues = {
  contact: CheckoutContactValues;
  shipping: CheckoutShippingValues;
  deliveryMethod: DeliveryMethodId;
  payment: CheckoutPaymentValues;
};

export type CheckoutFieldErrors = Partial<
  Record<
    | "fullName"
    | "email"
    | "phone"
    | "street"
    | "city"
    | "province"
    | "postalCode"
    | "country"
    | "cardholderName"
    | "paypalEmail",
    string
  >
>;

export type DemoOrderItem = {
  productId: string;
  slug: string;
  name: string;
  format: string;
  imageUrl: string;
  imageAlt: string;
  quantity: number;
  unitPrice: number;
  cadence: ReplenishmentCadence;
};

export type DemoOrderTotals = {
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  tax: number;
  total: number;
};

export type DemoOrderRecord = {
  id: string;
  orderNumber: string;
  placedAtIso: string;
  placedDate: string;
  statusLabel: string;
  isDemoCheckoutOrder: boolean;
  summaryNote: string;
  lotReference: string;
  contact: CheckoutContactValues;
  shippingAddress: CheckoutShippingValues;
  deliveryMethod: {
    id: DeliveryMethodId;
    label: string;
    estimate: string;
    cost: number;
  };
  paymentMethod: {
    id: PaymentMethodId;
    label: string;
    summary: string;
  };
  totals: DemoOrderTotals;
  items: DemoOrderItem[];
};

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatCurrency(amount: number): string {
  const rounded = roundMoney(amount);
  const hasCents = Math.abs(rounded - Math.round(rounded)) > 0.001;
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })
    .format(rounded)
    .replace("CA$", "$");
}

export function formatExactCurrency(amount: number): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(roundMoney(amount))
    .replace("CA$", "$");
}

export function getDeliveryOption(methodId: DeliveryMethodId): DeliveryOption {
  return DELIVERY_OPTIONS.find((opt) => opt.id === methodId) ?? DELIVERY_OPTIONS[0];
}

export function calculateShippingCost(subtotal: number, deliveryMethod: DeliveryMethodId): number {
  if (subtotal <= 0) return 0;
  const option = getDeliveryOption(deliveryMethod);
  if (option.freeThreshold !== undefined && subtotal >= option.freeThreshold) {
    return 0;
  }
  return option.baseCost;
}

export function resolvePromoCode(rawCode: string | null | undefined) {
  if (!rawCode) return null;
  const normalized = rawCode.trim().toUpperCase();
  return DEMO_PROMO_CODES[normalized] ?? null;
}

export function calculateOrderTotals(
  subtotal: number,
  deliveryMethod: DeliveryMethodId = "standard",
  promoCode?: string | null,
): DemoOrderTotals {
  const safeSubtotal = roundMoney(Math.max(0, subtotal));
  const promo = resolvePromoCode(promoCode);
  const discount = promo ? roundMoney(safeSubtotal * promo.rate) : 0;
  const discountedSubtotal = roundMoney(Math.max(0, safeSubtotal - discount));
  const shipping = calculateShippingCost(discountedSubtotal, deliveryMethod);
  const tax = roundMoney((discountedSubtotal + shipping) * ILLUSTRATIVE_TAX_RATE);
  const total = roundMoney(discountedSubtotal + shipping + tax);

  return {
    subtotal: safeSubtotal,
    discount,
    promoCode: promo ? promo.code : null,
    shipping,
    tax,
    total,
  };
}

export function validatePhoneNumber(phone: string): string | undefined {
  const trimmed = phone.trim();
  if (!trimmed) {
    return "Please enter a phone number.";
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return "Please enter a valid phone number with 10 to 15 digits.";
  }
  if (!/^[+\d\s().-]+$/.test(trimmed)) {
    return "Phone number can only include digits, spaces, parentheses, +, or hyphens.";
  }
  return undefined;
}

export function validatePostalCode(postalCode: string, country: string): string | undefined {
  const trimmed = postalCode.trim().toUpperCase();
  if (!trimmed) {
    return "Please enter a postal or ZIP code.";
  }
  if (country === "Canada") {
    if (!/^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/.test(trimmed)) {
      return "Please enter a valid Canadian postal code (for example, M6J 2Z9).";
    }
    return undefined;
  }
  if (country === "United States") {
    if (!/^\d{5}(-\d{4})?$/.test(trimmed)) {
      return "Please enter a valid US ZIP code (for example, 10012).";
    }
    return undefined;
  }
  if (trimmed.length < 4 || trimmed.length > 10) {
    return "Please enter a valid postal or ZIP code.";
  }
  return undefined;
}

export function validateContactAndShipping(
  contact: CheckoutContactValues,
  shipping: CheckoutShippingValues,
): CheckoutFieldErrors {
  const errors: CheckoutFieldErrors = {};

  if (contact.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const emailError = validateEmail(contact.email);
  if (emailError) {
    errors.email = emailError;
  }

  const phoneError = validatePhoneNumber(contact.phone);
  if (phoneError) {
    errors.phone = phoneError;
  }

  if (shipping.street.trim().length < 4) {
    errors.street = "Please enter your street address.";
  }

  if (shipping.city.trim().length < 2) {
    errors.city = "Please enter your city.";
  }

  if (shipping.province.trim().length < 2) {
    errors.province = "Please enter your province or state.";
  }

  const postalError = validatePostalCode(shipping.postalCode, shipping.country);
  if (postalError) {
    errors.postalCode = postalError;
  }

  if (!shipping.country.trim()) {
    errors.country = "Please select a country.";
  }

  return errors;
}

export function validatePaymentSection(payment: CheckoutPaymentValues): CheckoutFieldErrors {
  const errors: CheckoutFieldErrors = {};

  if (payment.method === "card") {
    if (payment.cardholderName.trim().length < 2) {
      errors.cardholderName = "Please enter a name for the demo card preview.";
    }
  } else if (payment.method === "paypal") {
    const emailError = validateEmail(payment.paypalEmail);
    if (emailError) {
      errors.paypalEmail = emailError;
    }
  }

  return errors;
}

export function generateDemoOrderId(): string {
  const now = new Date();
  const year = now.getFullYear();
  const timePart = now.getTime().toString(36).slice(-4).toUpperCase();
  const randomPart = Math.floor(100 + Math.random() * 900);
  return `OSS-${year}-${timePart}${randomPart}`;
}

export function formatOrderDate(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function buildDemoOrderRecord(
  cart: CartLine[],
  values: CheckoutFormValues,
  promoCode: string | null,
): DemoOrderRecord {
  const now = new Date();
  const orderNumber = generateDemoOrderId();
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const totals = calculateOrderTotals(subtotal, values.deliveryMethod, promoCode);
  const deliveryOption = getDeliveryOption(values.deliveryMethod);

  const paymentSummary =
    values.payment.method === "card"
      ? `Demo test card ···· 4242 (${values.payment.cardholderName.trim()})`
      : `Demo PayPal preview (${values.payment.paypalEmail.trim().toLowerCase()})`;

  return {
    id: orderNumber,
    orderNumber,
    placedAtIso: now.toISOString(),
    placedDate: formatOrderDate(now),
    statusLabel: "Demo order confirmed",
    isDemoCheckoutOrder: true,
    summaryNote: "Frontend checkout preview · No payment was charged and no parcel will ship.",
    lotReference: `LOT-DEMO-${orderNumber.slice(-5)}`,
    contact: {
      fullName: values.contact.fullName.trim(),
      email: values.contact.email.trim().toLowerCase(),
      phone: values.contact.phone.trim(),
    },
    shippingAddress: {
      street: values.shipping.street.trim(),
      apartment: values.shipping.apartment.trim(),
      city: values.shipping.city.trim(),
      province: values.shipping.province.trim(),
      postalCode: values.shipping.postalCode.trim().toUpperCase(),
      country: values.shipping.country.trim(),
    },
    deliveryMethod: {
      id: deliveryOption.id,
      label: deliveryOption.label,
      estimate: deliveryOption.estimate,
      cost: totals.shipping,
    },
    paymentMethod: {
      id: values.payment.method,
      label: values.payment.method === "card" ? "Credit / Debit Card (Demo)" : "PayPal (Demo)",
      summary: paymentSummary,
    },
    totals,
    items: cart.map((line) => ({
      productId: line.product.id,
      slug: line.product.slug,
      name: line.product.name,
      format: line.product.format,
      imageUrl: line.product.imageUrl,
      imageAlt: line.product.imageAlt,
      quantity: line.quantity,
      unitPrice: line.product.price,
      cadence: line.cadence,
    })),
  };
}
