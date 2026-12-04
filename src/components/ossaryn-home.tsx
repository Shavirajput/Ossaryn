import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  FlaskConical,
  Leaf,
  Menu,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sprout,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import heroImage from "@/assets/ossaryn-editorial-hero.asset.json";
import logoImage from "@/assets/ossaryn-logo.asset.json";

type Product = {
  id: string;
  name: string;
  format: string;
  price: number;
  stage: "sage" | "stone" | "earth";
  pack: "jar" | "pouch";
};

type CartLine = { product: Product; quantity: number };

const products: Product[] = [
  { id: "daily", name: "Daily Essentials", format: "Capsule concept", price: 32, stage: "sage", pack: "jar" },
  { id: "plant", name: "Plant Protein", format: "Powder concept", price: 38, stage: "stone", pack: "jar" },
  { id: "single", name: "Single-Serve Mix", format: "Sachet concept", price: 24, stage: "earth", pack: "pouch" },
];

const navLinks = [
  { label: "Shop", href: "#featured" },
  { label: "Learn", href: "#learn" },
  { label: "About", href: "#about" },
  { label: "Help", href: "#faq" },
];

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(amount);

function ProductPack({ product }: { product: Product }) {
  return (
    <div className={`product-stage product-stage--${product.stage}`} aria-hidden="true">
      <div className={product.pack === "jar" ? "pack-jar" : "pack-pouch"}>
        <div className="pack-label">
          <Leaf aria-hidden="true" />
          <strong>OSSARYN</strong>
          <span>{product.format}</span>
        </div>
      </div>
    </div>
  );
}

export function OssarynHome() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
  const cartTotal = cart.reduce((total, line) => total + line.quantity * line.product.price, 0);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (!existing) return [...current, { product, quantity: 1 }];
      return current.map((line) =>
        line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
      );
    });
    setCartOpen(true);
  };

  const changeQuantity = (productId: string, amount: number) => {
    setCart((current) =>
      current
        .map((line) =>
          line.product.id === productId ? { ...line, quantity: line.quantity + amount } : line,
        )
        .filter((line) => line.quantity > 0),
    );
  };

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterMessage("Thanks for your interest. This concept signup is not connected to a mailing list.");
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="bg-forest px-4 py-2 text-center text-xs text-primary-foreground sm:text-sm">
        <span className="font-semibold">Portfolio concept</span>
        <span aria-hidden="true" className="mx-2 text-sage">·</span>
        <a className="underline underline-offset-4" href="#project-note">Products and prices are illustrative</a>
      </div>

      <header className="sticky top-0 z-30 border-b border-primary-foreground/10 bg-primary text-primary-foreground">
        <div className="page-container">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-10">
            <Link to="/" aria-label="Ossaryn home" className="block w-32 shrink-0 sm:w-36">
              <img src={logoImage.url} alt="Ossaryn — Nutrition & Wellness" width="144" height="60" className="h-auto w-full" />
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center justify-center gap-8 text-sm lg:flex">
              {navLinks.map((item) => (
                <a className="header-link py-2" href={item.href} key={item.label}>{item.label}</a>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-1 sm:gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="hidden text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:inline-flex"
                onClick={() => setAccountOpen(true)}
              >
                Account
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                aria-label={`Open concept cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                onClick={() => setCartOpen(true)}
              >
                <ShoppingBag aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.65rem] font-semibold text-accent-foreground">
                    {cartCount}
                  </span>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground lg:hidden"
                aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMobileMenuOpen((open) => !open)}
              >
                {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </Button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav id="mobile-navigation" aria-label="Mobile navigation" className="grid gap-1 border-t border-primary-foreground/15 py-3 lg:hidden">
              {navLinks.map((item) => (
                <a className="header-link py-2 text-sm" href={item.href} key={item.label} onClick={() => setMobileMenuOpen(false)}>{item.label}</a>
              ))}
              <button className="header-link py-2 text-left text-sm sm:hidden" onClick={() => { setAccountOpen(true); setMobileMenuOpen(false); }} type="button">Account</button>
            </nav>
          )}
        </div>
      </header>

      <section className="bg-background">
        <div className="page-container grid min-h-[38rem] items-center gap-10 py-12 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:py-16 lg:min-h-[44rem]">
          <div className="max-w-xl py-4 md:py-10">
            <p className="eyebrow mb-5 flex items-center gap-2"><span className="h-px w-8 bg-earth" />Thoughtful nutrition · Everyday vitality</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              Nutrition that makes room for real life.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              A considered wellness concept built around clear information, useful education, and routines that feel easier to keep.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-sm shadow-none">
                <a href="#featured">Explore the concept range <ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-sm border-primary/30 bg-transparent shadow-none">
                <a href="#about">Our approach</a>
              </Button>
            </div>
            <p className="mt-8 flex items-center gap-2 text-xs leading-5 text-muted-foreground">
              <Check className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              No loud promises. Just a clearer place to begin.
            </p>
          </div>

          <figure className="relative min-w-0">
            <img
              src={heroImage.url}
              alt="Unbranded sample nutrition containers among botanical leaves on a warm stone surface."
              width="1536"
              height="1024"
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover object-center"
            />
            <figcaption className="absolute bottom-4 left-4 bg-background/90 px-3 py-2 text-[0.65rem] uppercase text-foreground sm:bottom-6 sm:left-6">
              Illustrative product photography
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Ossaryn principles" className="border-y border-border bg-stone-wash">
        <div className="page-container grid gap-5 py-5 sm:grid-cols-3 sm:gap-4">
          <div className="flex items-center gap-3"><Leaf className="h-5 w-5 shrink-0 text-forest" aria-hidden="true" /><span className="text-sm font-medium">Clear product information</span></div>
          <div className="flex items-center gap-3"><BookOpen className="h-5 w-5 shrink-0 text-forest" aria-hidden="true" /><span className="text-sm font-medium">Practical, thoughtful education</span></div>
          <div className="flex items-center gap-3"><RefreshCw className="h-5 w-5 shrink-0 text-forest" aria-hidden="true" /><span className="text-sm font-medium">Replenishment, always optional</span></div>
        </div>
      </section>

      <section id="shop" className="section-spacing">
        <div className="page-container">
          <div className="mb-9 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(15rem,0.65fr)] md:items-end md:gap-12">
            <div>
              <p className="eyebrow mb-3">A more considered routine</p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">Start with what matters to you.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground md:justify-self-end">
              A focused assortment concept, organized around everyday needs—not an endless shelf of choices.
            </p>
          </div>
          <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Leaf, title: "Daily foundations", text: "A few essentials for a steady routine." },
              { icon: Sprout, title: "Active living", text: "Flexible formats for days in motion." },
              { icon: FlaskConical, title: "Ingredient clarity", text: "The details matter before you decide." },
              { icon: RefreshCw, title: "Bundles & routines", text: "A simpler way to explore what fits." },
            ].map((item, index) => (
              <a className="group grid min-h-44 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-6 sm:px-5 lg:px-6" href="#featured" key={item.title}>
                <span className="font-display text-xs text-earth">0{index + 1}</span>
                <span className="min-w-0">
                  <item.icon className="mb-3 h-6 w-6 text-forest" aria-hidden="true" />
                  <span className="block font-display text-lg font-semibold text-ink">{item.title}</span>
                  <span className="mt-1 block text-sm leading-5 text-muted-foreground">{item.text}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="section-spacing border-y border-border bg-card">
        <div className="page-container">
          <div className="mb-8 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <p className="eyebrow mb-3">The concept collection</p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">A focused first assortment.</h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-muted-foreground sm:text-right">All product names and sample prices are illustrative. No products are available for purchase.</p>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article className="min-w-0" key={product.id}>
                <ProductPack product={product} />
                <div className="flex items-start justify-between gap-3 border-b border-border py-4">
                  <div className="min-w-0">
                    <p className="mb-1 text-[0.65rem] font-semibold uppercase text-earth">Concept sample</p>
                    <h3 className="truncate font-display text-xl font-semibold text-ink">{product.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{product.format}</p>
                  </div>
                  <p className="shrink-0 pt-5 text-sm font-medium text-ink">{formatPrice(product.price)} <span className="text-xs text-muted-foreground">CAD</span></p>
                </div>
                <Button className="mt-4 w-full justify-between rounded-sm shadow-none" onClick={() => addToCart(product)}>
                  Add to concept cart <ShoppingBag aria-hidden="true" />
                </Button>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs leading-5 text-muted-foreground">Sample prices shown in Canadian dollars for portfolio illustration only.</p>
        </div>
      </section>

      <section id="about" className="section-spacing bg-primary text-primary-foreground">
        <div className="page-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase text-sunbeam">Why Ossaryn</p>
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">Trust should be designed in.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-primary-foreground/75">
              Ossaryn is a brand concept with a simple point of view: make everyday nutrition easier to understand, easier to choose, and easier to sustain.
            </p>
            <a href="#transparency" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sunbeam underline underline-offset-4">
              See what clarity looks like <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-7 sm:grid-cols-2">
            {[
              { number: "01", title: "Clarity over hype", text: "Plain-language product details, without inflated promises." },
              { number: "02", title: "Evidence-minded", text: "Information that respects both the research and its limits." },
              { number: "03", title: "Everyday consistency", text: "Small, repeatable choices over perfect routines." },
              { number: "04", title: "Useful by design", text: "Helpful education and support built into the experience." },
            ].map((point) => (
              <div className="border-t border-primary-foreground/25 pt-4" key={point.number}>
                <p className="font-display text-sm text-sunbeam">{point.number}</p>
                <h3 className="mt-3 font-display text-xl font-semibold">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-primary-foreground/75">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="transparency" className="section-spacing">
        <div className="page-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-3">Information, in the open</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">Good choices start with good details.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">
              Before any product could be offered, its ingredients, directions, cautions, quality information, and claims would need to be verified and clearly explained.
            </p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {[
              "Product purpose and intended audience, in plain language",
              "Ingredients, serving details, directions, and relevant cautions",
              "Quality and sourcing information that can be independently verified",
              "Optional replenishment with clear frequency and account controls",
            ].map((item) => (
              <div className="flex items-start gap-4 py-5" key={item}>
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                <p className="text-sm leading-6 text-ink">{item}</p>
              </div>
            ))}
            <p className="py-4 text-xs leading-5 text-muted-foreground">These are proposed standards for the concept—not verified details about a live product.</p>
          </div>
        </div>
      </section>

      <section id="learn" className="border-y border-border bg-stone-wash">
        <div className="page-container grid gap-8 py-12 md:grid-cols-[0.7fr_1.3fr] md:items-center md:py-16 lg:gap-20">
          <div className="flex aspect-square max-h-80 items-center justify-center bg-sage-wash">
            <div className="grid h-36 w-36 place-items-center border border-forest/20 text-forest">
              <BookOpen className="h-12 w-12" aria-hidden="true" />
            </div>
          </div>
          <article className="max-w-2xl">
            <p className="eyebrow mb-3">The Ossaryn journal · concept preview</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">A better starting point for reading a label.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Serving information, ingredients, directions, and cautions should be easy to find and understand. Our imagined education hub starts with the basics—without turning information into a promise.
            </p>
            <a href="#transparency" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest underline underline-offset-4">
              Explore our approach <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      <section className="section-spacing">
        <div className="page-container grid gap-8 border-b border-border pb-12 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.65fr)] md:items-center">
          <div>
            <p className="eyebrow mb-3">When it works for you</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">A routine should stay yours.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
              Optional replenishment is part of the concept. In a live store, customers would be able to choose a frequency and skip, pause, or cancel with clear terms.
            </p>
          </div>
          <div className="flex items-start gap-4 border-l-2 border-sunbeam pl-5">
            <RefreshCw className="mt-1 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
            <div>
              <p className="font-display text-lg font-semibold text-ink">No subscription by default.</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Nothing recurring is active in this concept preview.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section-spacing border-y border-border bg-card">
        <div className="page-container grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-3">Good to know</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">A few clear answers.</h2>
          </div>
          <div>
            {[
              { question: "Can I place an order?", answer: "No. Ossaryn is a portfolio concept. Product names, sample prices, and cart interactions are illustrative only; nothing is available to purchase." },
              { question: "Are these real formulas or products?", answer: "No. The product range is a visual example. No product-specific ingredient lists, quality results, certifications, or health claims are being represented." },
              { question: "Is the subscription option active?", answer: "No. Replenishment is shown as a proposed customer option. There are no recurring charges or subscriptions in this preview." },
              { question: "Where would product guidance come from?", answer: "Any future product information would need to be substantiated and reviewed for each market before publication. This concept is not medical or regulatory advice." },
            ].map((item) => (
              <details className="faq-row" key={item.question}>
                <summary>{item.question}</summary>
                <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sage-wash py-14 sm:py-16">
        <div className="page-container grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-14">
          <div>
            <p className="eyebrow mb-3">A little more thought, in your inbox</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink">Notes for a more informed routine.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">A newsletter is part of the concept; this preview does not collect or store email addresses.</p>
          </div>
          <form className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={handleNewsletterSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <Input id="newsletter-email" name="email" type="email" autoComplete="email" required placeholder="Your email address" className="h-12 rounded-sm border-border bg-background px-4 text-sm" />
            <Button type="submit" size="lg" className="h-12 rounded-sm shadow-none">Sign me up <ArrowRight aria-hidden="true" /></Button>
            <p className="sm:col-span-2 text-xs leading-5 text-muted-foreground" aria-live="polite">{newsletterMessage || "No email will be saved or sent from this concept preview."}</p>
          </form>
        </div>
      </section>

      <footer id="project-note" className="bg-primary text-primary-foreground">
        <div className="page-container py-12 sm:py-14">
          <div className="grid gap-10 border-b border-primary-foreground/20 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]">
            <div className="max-w-sm">
              <Link to="/" aria-label="Ossaryn home" className="inline-block w-36">
                <img src={logoImage.url} alt="Ossaryn — Nutrition & Wellness" width="144" height="60" className="h-auto w-full" />
              </Link>
              <p className="mt-4 text-sm leading-6 text-primary-foreground/75">Thoughtful nutrition. Everyday vitality.</p>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase text-sunbeam">Explore</h2>
              <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
                <li><a className="header-link" href="#featured">Concept range</a></li>
                <li><a className="header-link" href="#learn">The journal</a></li>
                <li><a className="header-link" href="#about">Our approach</a></li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase text-sunbeam">Information</h2>
              <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
                <li><a className="header-link" href="#transparency">Transparency</a></li>
                <li><a className="header-link" href="#faq">Frequently asked</a></li>
                <li><button className="header-link text-left" onClick={() => setAccountOpen(true)} type="button">Account preview</button></li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase text-sunbeam">Portfolio concept</h2>
              <p className="mt-4 text-sm leading-6 text-primary-foreground/75">Ossaryn is a fictional brand exercise. No products are for sale; names, pricing, and visuals are illustrative.</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-5 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Ossaryn concept. All rights reserved.</p>
            <p>Toronto, Canada · Concept location only</p>
          </div>
        </div>
      </footer>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="w-full max-w-lg border-l border-border bg-background p-0 sm:max-w-lg">
          <div className="flex h-full flex-col">
            <SheetHeader className="border-b border-border px-6 py-5 pr-14 text-left">
              <SheetTitle className="font-display text-2xl">Concept cart <span className="text-sm font-normal text-muted-foreground">({cartCount})</span></SheetTitle>
              <SheetDescription>Illustrative items only. Checkout is not enabled.</SheetDescription>
            </SheetHeader>
            {cart.length === 0 ? (
              <div className="grid flex-1 place-content-center px-6 text-center">
                <ShoppingBag className="mx-auto h-8 w-8 text-sage" aria-hidden="true" />
                <p className="mt-4 font-display text-lg font-semibold text-ink">Your concept cart is empty.</p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Explore the illustrative collection to see how this storefront interaction works.</p>
                <Button className="mt-6 rounded-sm shadow-none" onClick={() => setCartOpen(false)}>Continue exploring</Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6">
                  {cart.map((line) => (
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border py-5" key={line.product.id}>
                      <div className="min-w-0">
                        <p className="font-display font-semibold text-ink">{line.product.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">Illustrative sample · {formatPrice(line.product.price)} CAD</p>
                        <div className="mt-3 inline-flex items-center border border-border">
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none" aria-label={`Remove one ${line.product.name}`} onClick={() => changeQuantity(line.product.id, -1)}><Minus aria-hidden="true" /></Button>
                          <span className="w-8 text-center text-sm" aria-label="Quantity">{line.quantity}</span>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none" aria-label={`Add one ${line.product.name}`} onClick={() => changeQuantity(line.product.id, 1)}><Plus aria-hidden="true" /></Button>
                        </div>
                      </div>
                      <p className="pt-1 text-sm font-semibold text-ink">{formatPrice(line.product.price * line.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border px-6 py-5">
                  <div className="flex justify-between font-display font-semibold text-ink"><span>Illustrative subtotal</span><span>{formatPrice(cartTotal)} CAD</span></div>
                  <p className="mt-3 text-xs leading-5 text-muted-foreground">This is a demo interaction only; no order, payment, or product will be created.</p>
                  <Button className="mt-5 w-full rounded-sm shadow-none" disabled>Checkout unavailable</Button>
                </div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={accountOpen} onOpenChange={setAccountOpen}>
        <SheetContent side="right" className="w-full max-w-md border-l border-border bg-background p-0 sm:max-w-md">
          <div className="p-6 pt-12">
            <SheetHeader className="text-left">
              <SheetTitle className="font-display text-2xl">Account preview</SheetTitle>
              <SheetDescription>Customer accounts are not connected in this portfolio concept.</SheetDescription>
            </SheetHeader>
            <div className="mt-8 border-t border-border pt-5">
              <p className="text-sm leading-6 text-muted-foreground">A future live store could bring orders, preferences, and optional replenishment controls together here.</p>
              <Button className="mt-6 rounded-sm shadow-none" onClick={() => setAccountOpen(false)}>Back to the homepage</Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </main>
  );
}