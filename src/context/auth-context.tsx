import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_ACCOUNT_SETTINGS,
  DEFAULT_DEMO_WISHLIST_IDS,
  DEMO_CUSTOMER,
  INITIAL_DEMO_ADDRESSES,
  INITIAL_DEMO_ORDERS,
  type AccountSettings,
  type ConceptOrder,
  type CustomerProfile,
  type ShippingAddress,
} from "@/data/account";
import { ALL_PRODUCTS, type Product } from "@/data/products";

// Non-sensitive concept session metadata only. Passwords are NEVER stored in browser storage.
const ACCOUNT_STORAGE_KEY = "ossaryn-concept-account-v1";
const WISHLIST_STORAGE_KEY = "ossaryn-concept-wishlist-v1";

type PersistedAccountPayload = {
  user: CustomerProfile;
  rememberMe: boolean;
  addresses: ShippingAddress[];
  settings: AccountSettings;
};

type LoginInput = {
  email: string;
  fullName?: string;
  rememberMe: boolean;
};

type RegisterInput = {
  fullName: string;
  email: string;
};

type ProfileUpdateInput = {
  fullName: string;
  email: string;
  phone: string;
  routineFocus: string;
};

type NewAddressInput = Omit<ShippingAddress, "id" | "isDefault"> & {
  isDefault?: boolean;
};

type AuthContextValue = {
  user: CustomerProfile | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
  addresses: ShippingAddress[];
  orders: ConceptOrder[];
  settings: AccountSettings;
  wishlistIds: string[];
  wishlistProducts: Product[];
  login: (input: LoginInput) => CustomerProfile;
  register: (input: RegisterInput) => CustomerProfile;
  loginWithDemo: () => CustomerProfile;
  logout: () => void;
  updateProfile: (input: ProfileUpdateInput) => void;
  addAddress: (input: NewAddressInput) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  updateSettings: (partial: Partial<AccountSettings>) => void;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function deriveDisplayNameFromEmail(email: string): string {
  const localPart = email.split("@")[0] ?? "";
  const cleaned = localPart
    .replace(/[._-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
  return cleaned || "Ossaryn Member";
}

function readStoredAccount(): PersistedAccountPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      window.sessionStorage.getItem(ACCOUNT_STORAGE_KEY) ??
      window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedAccountPayload>;
    if (!parsed || !parsed.user || typeof parsed.user.email !== "string") {
      return null;
    }
    return {
      user: {
        id: typeof parsed.user.id === "string" ? parsed.user.id : "concept-member",
        fullName:
          typeof parsed.user.fullName === "string" && parsed.user.fullName.trim()
            ? parsed.user.fullName
            : deriveDisplayNameFromEmail(parsed.user.email),
        email: parsed.user.email,
        phone: typeof parsed.user.phone === "string" ? parsed.user.phone : "",
        routineFocus:
          typeof parsed.user.routineFocus === "string"
            ? parsed.user.routineFocus
            : "Daily foundations",
        memberSince:
          typeof parsed.user.memberSince === "string" ? parsed.user.memberSince : "December 2026",
      },
      rememberMe: Boolean(parsed.rememberMe),
      addresses: Array.isArray(parsed.addresses) ? parsed.addresses : INITIAL_DEMO_ADDRESSES,
      settings: parsed.settings
        ? { ...DEFAULT_ACCOUNT_SETTINGS, ...parsed.settings }
        : DEFAULT_ACCOUNT_SETTINGS,
    };
  } catch {
    return null;
  }
}

function readStoredWishlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ALL_PRODUCTS.map((product) => product.id));
    return parsed.filter((id): id is string => typeof id === "string" && validIds.has(id));
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // Deterministic initial SSR state so server and client hydration always match.
  const [user, setUser] = useState<CustomerProfile | null>(null);
  const [rememberMe, setRememberMe] = useState(false);
  const [addresses, setAddresses] = useState<ShippingAddress[]>(INITIAL_DEMO_ADDRESSES);
  const [settings, setSettings] = useState<AccountSettings>(DEFAULT_ACCOUNT_SETTINGS);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    const storedAccount = readStoredAccount();
    if (storedAccount) {
      setUser(storedAccount.user);
      setRememberMe(storedAccount.rememberMe);
      setAddresses(storedAccount.addresses);
      setSettings(storedAccount.settings);
    }

    const storedWishlist = readStoredWishlist();
    if (storedWishlist.length > 0) {
      setWishlistIds(storedWishlist);
    }

    setHasHydrated(true);
  }, []);

  // Persist only non-sensitive account profile metadata (never passwords).
  useEffect(() => {
    if (!hasHydrated || typeof window === "undefined") return;
    try {
      if (!user) {
        window.sessionStorage.removeItem(ACCOUNT_STORAGE_KEY);
        window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
        return;
      }

      const payload: PersistedAccountPayload = {
        user,
        rememberMe,
        addresses,
        settings,
      };
      const serialized = JSON.stringify(payload);

      if (rememberMe) {
        window.localStorage.setItem(ACCOUNT_STORAGE_KEY, serialized);
        window.sessionStorage.removeItem(ACCOUNT_STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(ACCOUNT_STORAGE_KEY, serialized);
        window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage restrictions in private browsing modes.
    }
  }, [user, rememberMe, addresses, settings, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated || typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage restrictions.
    }
  }, [wishlistIds, hasHydrated]);

  const login = useCallback((input: LoginInput): CustomerProfile => {
    const normalizedEmail = input.email.trim().toLowerCase();
    const isDemoEmail = normalizedEmail === DEMO_CUSTOMER.email.toLowerCase();
    const nextProfile: CustomerProfile = isDemoEmail
      ? { ...DEMO_CUSTOMER }
      : {
          id: `concept-${normalizedEmail}`,
          fullName: input.fullName?.trim() || deriveDisplayNameFromEmail(normalizedEmail),
          email: normalizedEmail,
          phone: "",
          routineFocus: "Daily foundations",
          memberSince: "December 2026",
        };

    setUser(nextProfile);
    setRememberMe(Boolean(input.rememberMe));
    return nextProfile;
  }, []);

  const register = useCallback((input: RegisterInput): CustomerProfile => {
    const normalizedEmail = input.email.trim().toLowerCase();
    const nextProfile: CustomerProfile = {
      id: `concept-${normalizedEmail}`,
      fullName: input.fullName.trim(),
      email: normalizedEmail,
      phone: "",
      routineFocus: "Daily foundations",
      memberSince: "December 2026",
    };

    setUser(nextProfile);
    setRememberMe(false);
    return nextProfile;
  }, []);

  const loginWithDemo = useCallback((): CustomerProfile => {
    const demoProfile = { ...DEMO_CUSTOMER };
    setUser(demoProfile);
    setRememberMe(false);
    setWishlistIds((current) => (current.length > 0 ? current : DEFAULT_DEMO_WISHLIST_IDS));
    return demoProfile;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setRememberMe(false);
  }, []);

  const updateProfile = useCallback((input: ProfileUpdateInput) => {
    setUser((current) =>
      current
        ? {
            ...current,
            fullName: input.fullName.trim(),
            email: input.email.trim().toLowerCase(),
            phone: input.phone.trim(),
            routineFocus: input.routineFocus.trim() || current.routineFocus,
          }
        : current,
    );
  }, []);

  const addAddress = useCallback((input: NewAddressInput) => {
    setAddresses((current) => {
      const id = `addr-${Date.now().toString(36)}`;
      const shouldBeDefault = input.isDefault || current.length === 0;
      const base = shouldBeDefault
        ? current.map((addr) => ({ ...addr, isDefault: false }))
        : current;
      return [
        ...base,
        {
          ...input,
          id,
          isDefault: shouldBeDefault,
        },
      ];
    });
  }, []);

  const removeAddress = useCallback((addressId: string) => {
    setAddresses((current) => {
      const next = current.filter((addr) => addr.id !== addressId);
      if (next.length > 0 && !next.some((addr) => addr.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  }, []);

  const setDefaultAddress = useCallback((addressId: string) => {
    setAddresses((current) =>
      current.map((addr) => ({
        ...addr,
        isDefault: addr.id === addressId,
      })),
    );
  }, []);

  const updateSettings = useCallback((partial: Partial<AccountSettings>) => {
    setSettings((current) => ({ ...current, ...partial }));
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlistIds((current) => current.filter((id) => id !== productId));
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => ALL_PRODUCTS.find((product) => product.id === id))
        .filter((item): item is Product => Boolean(item)),
    [wishlistIds],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      rememberMe,
      addresses,
      orders: INITIAL_DEMO_ORDERS,
      settings,
      wishlistIds,
      wishlistProducts,
      login,
      register,
      loginWithDemo,
      logout,
      updateProfile,
      addAddress,
      removeAddress,
      setDefaultAddress,
      updateSettings,
      toggleWishlist,
      removeFromWishlist,
      isInWishlist,
    }),
    [
      user,
      rememberMe,
      addresses,
      settings,
      wishlistIds,
      wishlistProducts,
      login,
      register,
      loginWithDemo,
      logout,
      updateProfile,
      addAddress,
      removeAddress,
      setDefaultAddress,
      updateSettings,
      toggleWishlist,
      removeFromWishlist,
      isInWishlist,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
