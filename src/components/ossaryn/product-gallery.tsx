import { useEffect, useState } from "react";

import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { MediaFrame } from "./media-frame";

type ProductGalleryProps = {
  product: Product;
};

export function ProductGallery({ product }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [product.id]);

  const galleryItems =
    product.gallery.length > 0
      ? product.gallery
      : [
          {
            id: "primary",
            url: product.imageUrl,
            alt: product.imageAlt,
            caption: `${product.name} · Illustrative concept vessel`,
          },
        ];

  const activeItem = galleryItems[selectedIndex] ?? galleryItems[0];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden border border-border bg-stone-wash">
        <MediaFrame
          src={activeItem.url}
          alt={activeItem.alt}
          fallbackTitle={product.name}
          aspectClassName="aspect-[4/3]"
          priority
        />
      </div>

      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3 text-xs text-muted-foreground">
        <p>{activeItem.caption}</p>
        <span className="shrink-0 tabular-nums">
          {selectedIndex + 1} / {galleryItems.length}
        </span>
      </div>

      {galleryItems.length > 1 && (
        <div
          role="group"
          aria-label={`Select image view for ${product.name}`}
          className="grid grid-cols-3 gap-3"
        >
          {galleryItems.map((item, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`View image ${index + 1}: ${item.caption}`}
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  "group relative overflow-hidden border text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  isSelected
                    ? "border-forest ring-1 ring-forest"
                    : "border-border opacity-80 hover:border-forest/50 hover:opacity-100",
                )}
              >
                <MediaFrame
                  src={item.url}
                  alt={item.alt}
                  fallbackTitle={product.name}
                  aspectClassName="aspect-[4/3]"
                  imgClassName="transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
