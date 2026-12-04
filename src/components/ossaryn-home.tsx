import { useState } from "react";

import {
  type CartLine,
  type CategoryId,
  type Product,
  type ReplenishmentCadence,
} from "@/data/ossaryn";
import { AccountDrawer } from "./ossaryn/account-drawer";
import { AnnouncementBar } from "./ossaryn/announcement-bar";
import { BrandPhilosophy } from "./ossaryn/brand-philosophy";
import { CartDrawer } from "./ossaryn/cart-drawer";
import { CategoryDiscovery } from "./ossaryn/category-discovery";
import { EducationSection } from "./ossaryn/education-section";
import { FaqSection } from "./ossaryn/faq-section";
import { FeaturedProducts } from "./ossaryn/featured-products";
import { HeroSection } from "./ossaryn/hero-section";
import { NewsletterSection } from "./ossaryn/newsletter-section";
import { ProductDetailSheet } from "./ossaryn/product-detail-sheet";
import { ReplenishmentSection } from "./ossaryn/replenishment-section";
import { SiteFooter } from "./ossaryn/site-footer";
import { SiteHeader } from "./ossaryn/site-header";
import { TransparencySection } from "./ossaryn/transparency-section";

export function OssarynHome() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
  const cartSubtotal = cart.reduce((total, line) => total + line.quantity * line.product.price, 0);

  const handleAddToCart = (product: Product, cadence: ReplenishmentCadence = "one-time") => {
    setCart((current) => {
      const existing = current.find(
        (line) => line.product.id === product.id && line.cadence === cadence,
      );
      if (!existing) {
        return [...current, { product, quantity: 1, cadence }];
      }
      return current.map((line) =>
        line.product.id === product.id && line.cadence === cadence
          ? { ...line, quantity: line.quantity + 1 }
          : line,
      );
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    cadence: ReplenishmentCadence,
    delta: number,
  ) => {
    setCart((current) =>
      current
        .map((line) =>
          line.product.id === productId && line.cadence === cadence
            ? { ...line, quantity: line.quantity + delta }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  };

  const handleRemoveLine = (productId: string, cadence: ReplenishmentCadence) => {
    setCart((current) =>
      current.filter((line) => !(line.product.id === productId && line.cadence === cadence)),
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <AnnouncementBar />

      <SiteHeader
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main id="main-content">
        <HeroSection />
        <CategoryDiscovery onSelectCategory={setActiveCategory} />
        <FeaturedProducts
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onInspectProduct={setInspectedProduct}
          onAddToCart={(product) => handleAddToCart(product, "one-time")}
        />
        <BrandPhilosophy />
        <TransparencySection />
        <EducationSection />
        <ReplenishmentSection />
        <FaqSection />
        <NewsletterSection />
      </main>

      <SiteFooter onOpenAccount={() => setAccountOpen(true)} onOpenCart={() => setCartOpen(true)} />

      <ProductDetailSheet
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cart}
        totalCount={cartCount}
        subtotal={cartSubtotal}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveLine={handleRemoveLine}
      />

      <AccountDrawer open={accountOpen} onOpenChange={setAccountOpen} />
    </div>
  );
}
