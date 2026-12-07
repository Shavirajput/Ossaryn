import { useState } from "react";
import { Check, Circle, Eye, EyeOff } from "lucide-react";

import { getPasswordRequirements } from "@/lib/auth-validation";
import { cn } from "@/lib/utils";

type PasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
  placeholder?: string;
  showRequirements?: boolean;
  hint?: string;
};

export function PasswordField({
  id,
  label,
  value,
  onChange,
  error,
  autoComplete = "current-password",
  placeholder = "Enter password",
  showRequirements = false,
  hint,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const requirements = showRequirements ? getPasswordRequirements(value) : [];
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const reqId = `${id}-requirements`;

  const describedBy = [
    error ? errorId : null,
    hint ? hintId : null,
    showRequirements ? reqId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block font-display text-xs font-semibold text-ink">
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={cn(
            "h-11 w-full rounded-sm border bg-background pl-3.5 pr-12 text-sm text-ink placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
            error ? "border-destructive" : "border-border hover:border-forest/50",
          )}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="absolute right-0.5 top-0.5 inline-flex h-10 w-10 items-center justify-center text-muted-foreground transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {hint && !error && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}

      {showRequirements && (
        <ul
          id={reqId}
          aria-label="Password requirements"
          className="grid gap-1.5 border border-border bg-background/70 p-3.5 sm:grid-cols-2"
        >
          {requirements.map((req) => (
            <li
              key={req.id}
              className={cn(
                "flex items-center gap-2 text-xs transition-colors",
                req.met ? "font-medium text-forest" : "text-muted-foreground",
              )}
            >
              {req.met ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
              ) : (
                <Circle className="h-3 w-3 shrink-0 text-border" aria-hidden="true" />
              )}
              <span>{req.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
