import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { validateEmail } from "@/lib/auth-validation";
import { OssarynLogo } from "./ossaryn-logo";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validateEmail(email);
    setError(validationError);
    if (validationError) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="project-note" className="bg-primary text-primary-foreground">
      <div className="page-container py-14 sm:py-16">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.8fr_0.85fr_0.9fr]">
          {/* Brand + Newsletter */}
          <div className="max-w-sm">
            <Link
              to="/"
              aria-label="Ossaryn home"
              className="inline-flex text-primary-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
            >
              <OssarynLogo showSubmark />
            </Link>
            <p className="mt-5 text-sm leading-6 tracking-[0.008em] text-primary-foreground/75">
              Science-informed nutrition, transparent information, and everyday wellness routines
              designed with quiet restraint.
            </p>

            <div className="mt-7 border-t border-primary-foreground/15 pt-5">
              <p className="font-display text-xs font-semibold tracking-wide text-sunbeam">
                Journal &amp; store notes
              </p>
              <p className="mt-1.5 text-xs leading-5 text-primary-foreground/70">
                Measured label-literacy essays only. Local concept preview—no email is transmitted.
              </p>

              {subscribed ? (
                <p
                  role="status"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-sunbeam"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Confirmed locally for newsletter preview.</span>
                </p>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-3 flex gap-2">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Newsletter email
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(undefined);
                    }}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(error)}
                    className="h-10 min-w-0 flex-1 rounded-sm border border-primary-foreground/25 bg-primary-foreground/5 px-3 text-xs text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter preview"
                    className="inline-flex h-10 shrink-0 items-center gap-1 rounded-sm bg-sunbeam px-3.5 font-display text-xs font-semibold text-forest transition-colors hover:bg-sunbeam/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-foreground"
                  >
                    <span>Join</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
              {error && (
                <p role="alert" className="mt-1.5 text-xs text-sunbeam">
                  {error}
                </p>
              )}
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h2 className="font-display text-xs font-semibold tracking-wide text-sunbeam">Shop</h2>
            <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
              <li>
                <Link className="header-link" to="/shop">
                  Shop all concepts
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/collections/daily-foundations">
                  Daily Foundations
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/collections/active-living">
                  Active Living
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/collections/targeted-wellness">
                  Targeted Wellness
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/cart">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/wishlist">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Customer */}
          <div>
            <h2 className="font-display text-xs font-semibold tracking-wide text-sunbeam">
              Company &amp; Account
            </h2>
            <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
              <li>
                <Link className="header-link" to="/about">
                  About Ossaryn
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/learn">
                  Education Hub
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/account">
                  Customer Account
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/login">
                  Sign In
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/register">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Legal Policies */}
          <div>
            <h2 className="font-display text-xs font-semibold tracking-wide text-sunbeam">
              Support &amp; Policies
            </h2>
            <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
              <li>
                <Link className="header-link" to="/faq">
                  Help &amp; FAQ
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/contact">
                  Contact Studio
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/shipping-returns">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/privacy-policy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="header-link" to="/terms">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Ossaryn Nutrition &amp; Wellness Concept. Fictional portfolio storefront—no real
            orders or health claims.
          </p>
          <p>Toronto, Canada</p>
        </div>
      </div>
    </footer>
  );
}
