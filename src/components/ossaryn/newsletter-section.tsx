import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setStatus("error");
      setFeedback("Please enter a valid email address format to preview this form.");
      return;
    }

    setStatus("submitted");
    setFeedback(
      "Preview confirmed. This portfolio concept does not collect, store, or send email addresses.",
    );
    setEmail("");
  };

  return (
    <section aria-labelledby="newsletter-heading" className="bg-sage-wash py-16 sm:py-20">
      <div className="page-container grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-14">
        <div>
          <p className="section-kicker mb-3">Journal dispatch</p>
          <h2
            id="newsletter-heading"
            className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink"
          >
            Notes for a clearer everyday routine.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
            An occasional reading list on nutrition label literacy and steady habits. This preview
            form stays entirely in your browser.
          </p>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]"
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <Input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            aria-invalid={status === "error"}
            aria-describedby="newsletter-feedback"
            placeholder="you@example.com"
            className="h-12 rounded-sm border-border bg-background px-4 text-sm text-ink placeholder:text-muted-foreground"
          />
          <Button
            type="submit"
            size="lg"
            className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none whitespace-nowrap"
          >
            <span>Join the dispatch</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <p
            id="newsletter-feedback"
            aria-live="polite"
            className={`sm:col-span-2 flex items-start gap-2 text-xs leading-5 ${
              status === "error"
                ? "text-destructive"
                : status === "submitted"
                  ? "font-medium text-forest"
                  : "text-muted-foreground"
            }`}
          >
            {status === "submitted" && (
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
            )}
            <span>
              {feedback || "No email address is transmitted or stored from this concept preview."}
            </span>
          </p>
        </form>
      </div>
    </section>
  );
}
