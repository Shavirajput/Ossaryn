import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Product } from "@/data/products";

type ProductFaqProps = {
  product: Product;
};

export function ProductFaq({ product }: ProductFaqProps) {
  if (product.faqs.length === 0) return null;

  return (
    <section aria-labelledby="product-faq-heading" className="section-spacing bg-background">
      <div className="page-container">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <p className="section-kicker mb-3">Product-specific FAQ</p>
            <h2
              id="product-faq-heading"
              className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink"
            >
              Common questions about {product.name}.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Straightforward answers explaining the illustrative format, label structure, and
              non-commercial scope of this concept entry.
            </p>
          </div>

          <Accordion type="single" collapsible className="border-t border-border">
            {product.faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="border-border">
                <AccordionTrigger className="py-5 text-left font-display text-base font-medium text-ink hover:text-forest hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-6 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
