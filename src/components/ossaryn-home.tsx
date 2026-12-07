import { useState } from "react";

import { useStorefront } from "@/context/storefront-context";
import { type CategoryId, type Product } from "@/data/ossaryn";
import { BrandPhilosophy } from "./ossaryn/brand-philosophy";
import { CategoryDiscovery } from "./ossaryn/category-discovery";
import { EducationSection } from "./ossaryn/education-section";
import { FaqSection } from "./ossaryn/faq-section";
import { FeaturedProducts } from "./ossaryn/featured-products";
import { HeroSection } from "./ossaryn/hero-section";
import { NewsletterSection } from "./ossaryn/newsletter-section";
import { ProductDetailSheet } from "./ossaryn/product-detail-sheet";
import { ReplenishmentSection } from "./ossaryn/replenishment-section";
import { StorefrontShell } from "./ossaryn/storefront-shell";
import { TransparencySection } from "./ossaryn/transparency-section";

export function OssarynHome() {
  const { addToCart } = useStorefront();
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  return (
    <StorefrontShell>
      <HeroSection />
      <CategoryDiscovery onSelectCategory={setActiveCategory} />
      <FeaturedProducts
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onInspectProduct={setInspectedProduct}
        onAddToCart={(product) => addToCart(product, "one-time", 1)}
      />
      <BrandPhilosophy />
      <TransparencySection />
      <EducationSection />
      <ReplenishmentSection />
      <FaqSection />
      <NewsletterSection />

      <ProductDetailSheet
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={(product, cadence) => addToCart(product, cadence, 1)}
      />
    </StorefrontShell>
  );
}
