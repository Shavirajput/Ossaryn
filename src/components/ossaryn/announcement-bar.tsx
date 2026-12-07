import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="border-b border-primary-foreground/10 bg-forest text-primary-foreground">
      <div className="page-container flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs">
        <p className="mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center leading-relaxed text-primary-foreground/90">
          <span className="font-medium text-primary-foreground">Portfolio concept storefront</span>
          <span aria-hidden="true" className="text-sage">
            ·
          </span>
          <Link
            to="/about"
            className="underline decoration-primary-foreground/40 underline-offset-4 transition-colors hover:text-sunbeam hover:decoration-sunbeam"
          >
            Illustrative products and sample CAD pricing only
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-primary-foreground/70 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sunbeam"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
