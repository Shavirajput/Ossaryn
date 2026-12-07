import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { AccountDrawer } from "@/components/ossaryn/account-drawer";
import { CartDrawer } from "@/components/ossaryn/cart-drawer";
import { INITIAL_DEMO_ORDERS } from "@/data/account";
import {
  ALL_PRODUCTS,
  type CartLine,
  type Product,
  type ReplenishmentCadence,
} from "@/data/products";
import {
  buildDemoOrderRecord,
  resolvePromoCode,
  type CheckoutFormValues,
  type DemoOrderRecord,
} from "@/lib/checkout";

const BAG_STORAGE_KEY = "ossaryn-concept-bag-v1";
const ORDERS_STORAGE_KEY = "ossaryn-concept-orders-v1";
const PROMO_STORAGE_KEY = "ossaryn-concept-promo-v1";

type PersistedCartLine = {
  productId: string;
  quantity: number;
  cadence: ReplenishmentCadence;
};

type StorefrontContextValue = {
  cart: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  promoCode: string | null;
  orders: DemoOrderRecord[];
  hasHydrated: boolean;
  cartOpen: boolean;
  accountOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
  addToCart: (product: Product, cadence?: ReplenishmentCadence, quantity?: number) => void;
  updateQuantity: (productId: string, cadence: ReplenishmentCadence, delta: number) => void;
  removeLine: (productId: string, cadence: ReplenishmentCadence) => void;
  clearCart: () => void;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  placeDemoOrder: (values: CheckoutFormValues) => DemoOrderRecord;
  getOrderById: (orderId: string) => DemoOrderRecord | undefined;
};

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

function isValidCadence(value: unknown): value is ReplenishmentCadence {
  return value === "one-time" || value === "30-days" || value === "45-days" || value === "60-days";
}

function hydrateStoredCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw =
      window.localStorage.getItem(BAG_STORAGE_KEY) ??
      window.sessionStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const hydrated: CartLine[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const entry = item as Partial<PersistedCartLine>;
      if (
        typeof entry.productId !== "string" ||
        typeof entry.quantity !== "number" ||
        entry.quantity < 1 ||
        !isValidCadence(entry.cadence)
      ) {
        continue;
      }
      const product = ALL_PRODUCTS.find((candidate) => candidate.id === entry.productId);
      if (!product) continue;
      hydrated.push({
        product,
        quantity: Math.floor(entry.quantity),
        cadence: entry.cadence,
      });
    }
    return hydrated;
  } catch {
    return [];
  }
}

function hydrateStoredOrders(): DemoOrderRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is DemoOrderRecord =>
        Boolean(entry) &&
        typeof entry === "object" &&
        typeof (entry as DemoOrderRecord).id === "string" &&
        Array.isArray((entry as DemoOrderRecord).items),
    );
  } catch {
    return [];
  }
}

function hydrateStoredPromo(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROMO_STORAGE_KEY);
    const resolved = resolvePromoCode(raw);
    return resolved ? resolved.code : null;
  } catch {
    return null;
  }
}

export function StorefrontProvider({ children }: { children: ReactNode }) {
  // Deterministic SSR initial state so server and client hydration always match.
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<DemoOrderRecord[]>([]);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    const storedCart = hydrateStoredCart();
    if (storedCart.length > 0) {
      setCart(storedCart);
    }
    const storedOrders = hydrateStoredOrders();
    if (storedOrders.length > 0) {
      setOrders(storedOrders);
    }
    const storedPromo = hydrateStoredPromo();
    if (storedPromo) {
      setPromoCode(storedPromo);
    }
    setHasLoadedStorage(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedStorage || typeof window === "undefined") return;
    try {
      const payload: PersistedCartLine[] = cart.map((line) => ({
        productId: line.product.id,
        quantity: line.quantity,
        cadence: line.cadence,
      }));
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(payload));
      window.sessionStorage.removeItem(BAG_STORAGE_KEY);
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, [cart, hasLoadedStorage]);

  useEffect(() => {
    if (!hasLoadedStorage || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, [orders, hasLoadedStorage]);

  useEffect(() => {
    if (!hasLoadedStorage || typeof window === "undefined") return;
    try {
      if (promoCode) {
        window.localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
      } else {
        window.localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage restrictions.
    }
  }, [promoCode, hasLoadedStorage]);

  const addToCart = useCallback(
    (product: Product, cadence: ReplenishmentCadence = "one-time", quantity = 1) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));
      setCart((current) => {
        const existing = current.find(
          (line) => line.product.id === product.id && line.cadence === cadence,
        );
        if (!existing) {
          return [...current, { product, quantity: safeQuantity, cadence }];
        }
        return current.map((line) =>
          line.product.id === product.id && line.cadence === cadence
            ? { ...line, quantity: line.quantity + safeQuantity }
            : line,
        );
      });
      setCartOpen(true);
    },
    [],
  );

  const updateQuantity = useCallback(
    (productId: string, cadence: ReplenishmentCadence, delta: number) => {
      setCart((current) =>
        current
          .map((line) =>
            line.product.id === productId && line.cadence === cadence
              ? { ...line, quantity: line.quantity + delta }
              : line,
          )
          .filter((line) => line.quantity > 0),
      );
    },
    [],
  );

  const removeLine = useCallback((productId: string, cadence: ReplenishmentCadence) => {
    setCart((current) =>
      current.filter((line) => !(line.product.id === productId && line.cadence === cadence)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback((rawCode: string): { ok: boolean; message: string } => {
    const trimmed = rawCode.trim();
    if (!trimmed) {
      return { ok: false, message: "Enter a concept promo code (for example, WELLNESS10)." };
    }
    const resolved = resolvePromoCode(trimmed);
    if (!resolved) {
      return {
        ok: false,
        message: "Unrecognized concept code. Try WELLNESS10 for a 10% illustrative preview.",
      };
    }
    setPromoCode(resolved.code);
    return { ok: true, message: `${resolved.code} applied (${resolved.label}).` };
  }, []);

  const clearPromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const placeDemoOrder = useCallback(
    (values: CheckoutFormValues): DemoOrderRecord => {
      if (cart.length === 0) {
        throw new Error("Cannot place an order with an empty shopping bag.");
      }

      const newOrder = buildDemoOrderRecord(cart, values, promoCode);

      // Persist synchronously first so immediate navigation or refresh always finds the order.
      const nextOrders = [newOrder, ...orders];
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
        } catch {
          // Proceed with in-memory state if storage is unavailable.
        }
      }

      setOrders(nextOrders);
      // Clear cart ONLY after successful order creation.
      setCart([]);
      setPromoCode(null);
      setCartOpen(false);

      return newOrder;
    },
    [cart, orders, promoCode],
  );

  const getOrderById = useCallback(
    (orderId: string): DemoOrderRecord | undefined => {
      return (
        orders.find((order) => order.id === orderId) ??
        INITIAL_DEMO_ORDERS.find((order) => order.id === orderId)
      );
    },
    [orders],
  );

  const cartCount = useMemo(() => cart.reduce((total, line) => total + line.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((total, line) => total + line.quantity * line.product.price, 0),
    [cart],
  );

  const value = useMemo<StorefrontContextValue>(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      orders,
      hasHydrated: hasLoadedStorage,
      cartOpen,
      accountOpen,
      setCartOpen,
      setAccountOpen,
      addToCart,
      updateQuantity,
      removeLine,
      clearCart,
      applyPromoCode,
      clearPromoCode,
      placeDemoOrder,
      getOrderById,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      orders,
      hasLoadedStorage,
      cartOpen,
      accountOpen,
      addToCart,
      updateQuantity,
      removeLine,
      clearCart,
      applyPromoCode,
      clearPromoCode,
      placeDemoOrder,
      getOrderById,
    ],
  );

  return (
    <StorefrontContext.Provider value={value}>
      {children}
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cart}
        totalCount={cartCount}
        subtotal={cartSubtotal}
        onUpdateQuantity={updateQuantity}
        onRemoveLine={removeLine}
      />
      <AccountDrawer open={accountOpen} onOpenChange={setAccountOpen} />
    </StorefrontContext.Provider>
  );
}

export function useStorefront(): StorefrontContextValue {
  const ctx = useContext(StorefrontContext);
  if (!ctx) {
    throw new Error("useStorefront must be used inside StorefrontProvider");
  }
  return ctx;
}
