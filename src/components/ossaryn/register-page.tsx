import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import type { CustomerProfile } from "@/data/account";
import { validateRegistrationForm, type RegistrationFormErrors } from "@/lib/auth-validation";
import { cn } from "@/lib/utils";
import { AuthLayout } from "./auth-layout";
import { PasswordField } from "./password-field";

export function RegisterPage() {
  const { register } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<RegistrationFormErrors>({});
  const [registeredProfile, setRegisteredProfile] = useState<CustomerProfile | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateRegistrationForm({
      fullName,
      email,
      password,
      confirmPassword,
      acceptTerms,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Only non-sensitive profile details are recorded in concept session; password is discarded immediately.
    const profile = register({ fullName, email });
    setPassword("");
    setConfirmPassword("");
    setRegisteredProfile(profile);
  };

  return (
    <AuthLayout
      breadcrumbLabel="Create account"
      kicker="New member preview"
      title="Create an Ossaryn concept account."
      subtitle="Save favourite concept formats to your wishlist, organize illustrative shipping addresses, and manage quiet communication preferences."
      asideVariant="journal"
      asideHeading="Designed around clarity and consent."
      asideBody="In a live storefront, account creation would never opt you into marketing lists or recurring replenishment without an explicit choice."
    >
      {registeredProfile ? (
        <div className="space-y-6" role="status" aria-live="polite">
          <div className="border border-forest/30 bg-sage-wash/45 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <p className="section-kicker mb-1 text-forest">Registration preview complete</p>
                <h2 className="font-display text-xl font-semibold text-ink">
                  Welcome, {registeredProfile.fullName}.
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Your local concept profile has been created for{" "}
                  <span className="font-medium text-ink">{registeredProfile.email}</span>. Your
                  shopping bag and wishlist items remain preserved across pages.
                </p>
              </div>
            </div>
          </div>

          <dl className="grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-display text-xs font-semibold text-earth">Account holder</dt>
              <dd className="mt-1 text-ink">{registeredProfile.fullName}</dd>
            </div>
            <div>
              <dt className="font-display text-xs font-semibold text-earth">Email address</dt>
              <dd className="mt-1 text-ink">{registeredProfile.email}</dd>
            </div>
            <div>
              <dt className="font-display text-xs font-semibold text-earth">Session type</dt>
              <dd className="mt-1 text-muted-foreground">
                Frontend portfolio preview (no password stored)
              </dd>
            </div>
            <div>
              <dt className="font-display text-xs font-semibold text-earth">Default purchasing</dt>
              <dd className="mt-1 text-muted-foreground">One-time sample</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none"
            >
              <Link to="/account">
                <span>Open account dashboard</span>
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-sm border-border bg-transparent px-5 font-display text-sm font-medium text-ink shadow-none hover:bg-stone-wash"
            >
              <Link to="/shop">Continue shopping</Link>
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="register-name"
              className="block font-display text-xs font-semibold text-ink"
            >
              Full name
            </label>
            <input
              id="register-name"
              name="fullName"
              type="text"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              autoComplete="name"
              placeholder="Claire Mercer"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "register-name-error" : undefined}
              className={cn(
                "h-11 w-full rounded-sm border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                errors.fullName ? "border-destructive" : "border-border hover:border-forest/50",
              )}
            />
            {errors.fullName && (
              <p
                id="register-name-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="register-email"
              className="block font-display text-xs font-semibold text-ink"
            >
              Email address
            </label>
            <input
              id="register-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              autoComplete="email"
              placeholder="name@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "register-email-error" : undefined}
              className={cn(
                "h-11 w-full rounded-sm border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                errors.email ? "border-destructive" : "border-border hover:border-forest/50",
              )}
            />
            {errors.email && (
              <p
                id="register-email-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.email}
              </p>
            )}
          </div>

          <PasswordField
            id="register-password"
            label="Password"
            value={password}
            onChange={(value) => {
              setPassword(value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            error={errors.password}
            autoComplete="new-password"
            placeholder="Create a strong demo password"
            showRequirements
          />

          <PasswordField
            id="register-confirm-password"
            label="Confirm password"
            value={confirmPassword}
            onChange={(value) => {
              setConfirmPassword(value);
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            error={errors.confirmPassword}
            autoComplete="new-password"
            placeholder="Re-enter your password"
          />

          <div className="space-y-2 pt-1">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-ink">
              <input
                id="register-terms"
                type="checkbox"
                checked={acceptTerms}
                onChange={(event) => {
                  setAcceptTerms(event.target.checked);
                  if (errors.acceptTerms) {
                    setErrors((prev) => ({ ...prev, acceptTerms: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.acceptTerms)}
                aria-describedby={errors.acceptTerms ? "register-terms-error" : undefined}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-border accent-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <span>
                I understand Ossaryn is an illustrative portfolio storefront and accept the concept
                terms and privacy notice. No real credentials or personal data are transmitted.
              </span>
            </label>
            {errors.acceptTerms && (
              <p
                id="register-terms-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.acceptTerms}
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="h-12 w-full justify-between rounded-sm px-5 font-display text-sm font-medium shadow-none"
          >
            <span>Create concept account</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <p className="border-t border-border pt-5 text-center text-xs text-muted-foreground">
            Already have a concept account?{" "}
            <Link
              to="/login"
              className="font-display font-semibold text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
