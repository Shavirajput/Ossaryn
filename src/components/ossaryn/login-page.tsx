import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { DEMO_CUSTOMER } from "@/data/account";
import { validateLoginForm, type LoginFormErrors } from "@/lib/auth-validation";
import { cn } from "@/lib/utils";
import { AuthLayout } from "./auth-layout";
import { PasswordField } from "./password-field";

type LoginPageProps = {
  onLoginSuccess?: () => void;
};

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const { user, isAuthenticated, login, loginWithDemo, logout } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateLoginForm({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Only non-sensitive email & session preference are passed to AuthContext; password is never stored.
    login({ email, rememberMe });
    setPassword("");

    if (onLoginSuccess) {
      onLoginSuccess();
    } else {
      void navigate({ to: "/account" });
    }
  };

  const handleDemoAccess = () => {
    loginWithDemo();
    if (onLoginSuccess) {
      onLoginSuccess();
    } else {
      void navigate({ to: "/account" });
    }
  };

  return (
    <AuthLayout
      breadcrumbLabel="Sign in"
      kicker="Customer account preview"
      title="Welcome back to Ossaryn."
      subtitle="Sign in to inspect your saved wishlist items, illustrative order records, and delivery preferences. Your concept shopping bag remains untouched."
      asideVariant="vessels"
      asideHeading="Calm account controls, never forced."
      asideBody="A live Ossaryn account would surface saved products, readable lot records, and optional replenishment preferences without locking browsing or one-time orders behind a wall."
    >
      {isAuthenticated && user ? (
        <div className="space-y-6">
          <div className="border border-forest/30 bg-sage-wash/40 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-semibold text-ink">
                  Signed in as {user.fullName}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{user.email}</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Your active concept account session is ready. Visit your dashboard to review saved
                  items, addresses, and settings.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              asChild
              className="h-11 rounded-sm px-5 font-display text-xs font-medium shadow-none"
            >
              <Link to="/account">
                <span>Open account dashboard</span>
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={logout}
              className="h-11 rounded-sm border-border bg-transparent px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
            >
              Sign out
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="login-email"
              className="block font-display text-xs font-semibold text-ink"
            >
              Email address
            </label>
            <input
              id="login-email"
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
              aria-describedby={errors.email ? "login-email-error" : undefined}
              className={cn(
                "h-11 w-full rounded-sm border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                errors.email ? "border-destructive" : "border-border hover:border-forest/50",
              )}
            />
            {errors.email && (
              <p
                id="login-email-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.email}
              </p>
            )}
          </div>

          <PasswordField
            id="login-password"
            label="Password"
            value={password}
            onChange={(value) => {
              setPassword(value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            error={errors.password}
            autoComplete="current-password"
            placeholder="Minimum 8 characters"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2.5 text-xs text-ink">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 rounded-sm border-border accent-forest focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <span>Remember my concept profile on this browser</span>
            </label>

            <Link
              to="/forgot-password"
              className="inline-flex min-h-10 items-center font-display text-xs font-medium text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
            >
              Forgot password?
            </Link>
          </div>

          <p className="text-xs leading-5 text-muted-foreground">
            Selecting &ldquo;Remember&rdquo; keeps only your display name and email in browser
            storage for demo convenience—passwords are never stored.
          </p>

          <Button
            type="submit"
            size="lg"
            className="h-12 w-full justify-between rounded-sm px-5 font-display text-sm font-medium shadow-none"
          >
            <span>Sign in to concept account</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <div className="border-t border-border pt-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-xs font-semibold text-ink">
                  Want to explore immediately?
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Preview as {DEMO_CUSTOMER.fullName} with sample orders and saved items.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={handleDemoAccess}
                className="h-10 shrink-0 rounded-sm border-border bg-transparent px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash whitespace-nowrap"
              >
                Preview demo account
              </Button>
            </div>
          </div>

          <p className="border-t border-border pt-5 text-center text-xs text-muted-foreground">
            New to Ossaryn?{" "}
            <Link
              to="/register"
              className="font-display font-semibold text-forest transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
            >
              Create a concept account
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
