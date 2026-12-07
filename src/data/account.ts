import dailyEssentialsImage from "@/assets/images/ossaryn_daily_essentials_1796373618932.jpg";
import eveningMineralsImage from "@/assets/images/ossaryn_evening_minerals_1796373618751.jpg";
import plantProteinImage from "@/assets/images/ossaryn_plant_protein_1796373615486.jpg";
import singleServeImage from "@/assets/images/ossaryn_single_serve_mix_1796373617950.jpg";
import type { DemoOrderRecord } from "@/lib/checkout";
import type { ReplenishmentCadence } from "./products";

export type AccountTabId =
  "overview" | "profile" | "addresses" | "orders" | "wishlist" | "settings";

export const ACCOUNT_TABS: { id: AccountTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Personal info" },
  { id: "addresses", label: "Addresses" },
  { id: "orders", label: "Order history" },
  { id: "wishlist", label: "Wishlist" },
  { id: "settings", label: "Settings" },
];

export function isValidAccountTab(value: unknown): value is AccountTabId {
  return (
    value === "overview" ||
    value === "profile" ||
    value === "addresses" ||
    value === "orders" ||
    value === "wishlist" ||
    value === "settings"
  );
}

export type CustomerProfile = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  routineFocus: string;
  memberSince: string;
};

export type ShippingAddress = {
  id: string;
  label: string;
  recipient: string;
  street: string;
  unit?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
};

export type ConceptOrder = DemoOrderRecord;

export type AccountSettings = {
  orderUpdatesEmail: boolean;
  journalNotesEmail: boolean;
  replenishmentReminders: boolean;
  defaultCadence: ReplenishmentCadence;
};

export const DEMO_CUSTOMER: CustomerProfile = {
  id: "demo-member-01",
  fullName: "Claire Mercer",
  email: "claire.mercer@ossaryn-concept.example",
  phone: "+1 (416) 555-0148",
  routineFocus: "Daily foundations & evening routines",
  memberSince: "March 2026",
};

export const INITIAL_DEMO_ADDRESSES: ShippingAddress[] = [
  {
    id: "addr-home",
    label: "Home (Toronto)",
    recipient: "Claire Mercer",
    street: "214 Ossington Avenue",
    unit: "Suite 402",
    city: "Toronto",
    province: "ON",
    postalCode: "M6J 2Z9",
    country: "Canada",
    isDefault: true,
  },
  {
    id: "addr-studio",
    label: "Work studio",
    recipient: "Claire Mercer",
    street: "88 Spadina Avenue",
    unit: "Floor 3",
    city: "Toronto",
    province: "ON",
    postalCode: "M5V 2J4",
    country: "Canada",
    isDefault: false,
  },
];

export const INITIAL_DEMO_ORDERS: DemoOrderRecord[] = [
  {
    id: "OSS-2026-104",
    orderNumber: "OSS-2026-104",
    placedAtIso: "2026-10-14T14:20:00.000Z",
    placedDate: "14 October 2026",
    statusLabel: "Illustrative sample record",
    isDemoCheckoutOrder: false,
    summaryNote: "One-time sample demonstration · No real shipment or charge.",
    lotReference: "LOT-CONCEPT-2610A (placeholder)",
    contact: {
      fullName: "Claire Mercer",
      email: "claire.mercer@ossaryn-concept.example",
      phone: "+1 (416) 555-0148",
    },
    shippingAddress: {
      street: "214 Ossington Avenue",
      apartment: "Suite 402",
      city: "Toronto",
      province: "ON",
      postalCode: "M6J 2Z9",
      country: "Canada",
    },
    deliveryMethod: {
      id: "standard",
      label: "Standard shipping",
      estimate: "3–5 business days (illustrative)",
      cost: 8,
    },
    paymentMethod: {
      id: "card",
      label: "Credit / Debit Card (Demo)",
      summary: "Demo test card ···· 4242 (Claire Mercer)",
    },
    totals: {
      subtotal: 66,
      discount: 0,
      promoCode: null,
      shipping: 8,
      tax: 9.62,
      total: 83.62,
    },
    items: [
      {
        productId: "daily-essentials",
        slug: "daily-essentials",
        name: "Daily Essentials",
        format: "60 plant capsules",
        imageUrl: dailyEssentialsImage,
        imageAlt: "Unbranded matte forest-green glass jar on travertine stone.",
        quantity: 1,
        unitPrice: 32,
        cadence: "one-time",
      },
      {
        productId: "evening-mineral-blend",
        slug: "evening-mineral-blend",
        name: "Evening Mineral Blend",
        format: "60 plant capsules",
        imageUrl: eveningMineralsImage,
        imageAlt: "Matte deep-green amber glass apothecary jar with wooden lid.",
        quantity: 1,
        unitPrice: 34,
        cadence: "one-time",
      },
    ],
  },
  {
    id: "OSS-2026-089",
    orderNumber: "OSS-2026-089",
    placedAtIso: "2026-09-02T10:05:00.000Z",
    placedDate: "02 September 2026",
    statusLabel: "Illustrative sample record",
    isDemoCheckoutOrder: false,
    summaryNote: "Single-purchase concept preview · Label documentation archived.",
    lotReference: "LOT-CONCEPT-2609B (placeholder)",
    contact: {
      fullName: "Claire Mercer",
      email: "claire.mercer@ossaryn-concept.example",
      phone: "+1 (416) 555-0148",
    },
    shippingAddress: {
      street: "214 Ossington Avenue",
      apartment: "Suite 402",
      city: "Toronto",
      province: "ON",
      postalCode: "M6J 2Z9",
      country: "Canada",
    },
    deliveryMethod: {
      id: "standard",
      label: "Standard shipping",
      estimate: "3–5 business days (illustrative)",
      cost: 8,
    },
    paymentMethod: {
      id: "paypal",
      label: "PayPal (Demo)",
      summary: "Demo PayPal preview (claire.mercer@ossaryn-concept.example)",
    },
    totals: {
      subtotal: 62,
      discount: 0,
      promoCode: null,
      shipping: 8,
      tax: 9.1,
      total: 79.1,
    },
    items: [
      {
        productId: "plant-protein",
        slug: "plant-protein",
        name: "Plant Protein",
        format: "750 g canister",
        imageUrl: plantProteinImage,
        imageAlt: "Matte ivory powder canister with forest-green lid.",
        quantity: 1,
        unitPrice: 38,
        cadence: "one-time",
      },
      {
        productId: "single-serve-mix",
        slug: "single-serve-mix",
        name: "Single-Serve Mix",
        format: "14 sachets",
        imageUrl: singleServeImage,
        imageAlt: "Warm sand single-serve paper sachets on travertine.",
        quantity: 1,
        unitPrice: 24,
        cadence: "one-time",
      },
    ],
  },
];

export const DEFAULT_ACCOUNT_SETTINGS: AccountSettings = {
  orderUpdatesEmail: true,
  journalNotesEmail: true,
  replenishmentReminders: false,
  defaultCadence: "one-time",
};

export const DEFAULT_DEMO_WISHLIST_IDS: string[] = [
  "daily-essentials",
  "botanical-electrolyte-drops",
];
