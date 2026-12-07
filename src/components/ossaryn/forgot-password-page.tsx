import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, MailCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  validateEmail,
  validateResetPasswordForm,
  type ResetPasswordErrors,
} from "@/lib/auth-validation";
import { cn } from "@/lib/utils";
import { AuthLayout } from "./auth-layout";
import { PasswordField } from "./password-field";

type RecoveryStage = "request" | "confirmation" | "reset" | "complete";

export function ForgotPasswordPage() {
  const [stage, setStage] = useState<RecoveryStage>("request");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetErrors, setResetErrors] = useState<ResetPasswordErrors>({});

  const handleRequestSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const error = validateEmail(email);
    setEmailError(error);
    if (error) return;
    setStage("confirmation");
  };

  const handleResetSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateResetPasswordForm({
      password: newPassword,
      confirmPassword,
    });
    setResetErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Clear password fields immediately—nothing is stored in browser storage.
    setNewPassword("");
    setConfirmPassword("");
    setStage("complete");
  };

  return (
    <AuthLayout
      breadcrumbLabel="Password recovery"
      kicker="Account recovery preview"
      title={
        stage === "reset"
          ? "Set a new concept password."
          : stage === "complete"
            ? "Password recovery preview complete."
            : "Recover access to your account."
      }
      subtitle={
        stage === "reset"
          ? "Preview the new-password validation interface with real-time strength requirements."
          : stage === "complete"
            ? "The simulated reset flow finished cleanly without storing credentials."
            : "Enter the email associated with your concept account to preview Ossaryn's calm recovery confirmation and password reset flow."
      }
      asideVariant="journal"
      asideHeading="Transparent recovery without dark patterns."
      asideBody="In a live storefront, recovery links would expire promptly, avoid leaking whether an email exists, and invalidate older sessions upon password change."
    >
      {stage === "request" && (
        <form onSubmit={handleRequestSubmit} noValidate className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="recovery-email"
              className="block font-display text-xs font-semibold text-ink"
            >
              Email address
            </label>
            <input
              id="recovery-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (emailError) setEmailError(undefined);
              }}
              autoComplete="email"
              placeholder="name@example.com"
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "recovery-email-error" : undefined}
              className={cn(
                "h-11 w-full rounded-sm border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                emailError ? "border-destructive" : "border-border hover:border-forest/50",
              )}
            />
            {emailError && (
              <p
                id="recovery-email-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {emailError}
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="h-12 w-full justify-between rounded-sm px-5 font-display text-sm font-medium shadow-none"
          >
            <span>Send recovery preview</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <div className="border-t border-border pt-5">
            <Link
              to="/login"
              className="inline-flex min-h-10 items-center gap-2 font-display text-xs font-medium text-muted-foreground transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to sign in</span>
            </Link>
          </div>
        </form>
      )}

      {stage === "confirmation" && (
        <div className="space-y-6" role="status" aria-live="polite">
          <div className="border border-forest/30 bg-sage-wash/40 p-6">
            <div className="flex items-start gap-3">
              <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <p className="section-kicker mb-1 text-forest">Recovery confirmation preview</p>
                <h2 className="font-display text-lg font-semibold text-ink">
                  Instructions prepared for {email.trim()}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  In a production storefront, a time-limited reset link would be dispatched only if
                  an account matches this address. No email is sent in this frontend demonstration.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              size="lg"
              onClick={() => setStage("reset")}
              className="h-12 rounded-sm px-5 font-display text-sm font-medium shadow-none"
            >
              <span>Preview new password interface</span>
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setStage("request")}
              className="h-12 rounded-sm border-border bg-transparent px-4 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
            >
              Use another email
            </Button>
          </div>

          <div className="border-t border-border pt-5">
            <Link
              to="/login"
              className="inline-flex min-h-10 items-center gap-2 font-display text-xs font-medium text-muted-foreground transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to sign in</span>
            </Link>
          </div>
        </div>
      )}

      {stage === "reset" && (
        <form onSubmit={handleResetSubmit} noValidate className="space-y-5">
          <p className="border border-border bg-stone-wash/60 p-3.5 text-xs leading-5 text-muted-foreground">
            Resetting concept access for{" "}
            <span className="font-medium text-ink">{email.trim()}</span>. No password value is
            stored or transmitted.
          </p>

          <PasswordField
            id="reset-new-password"
            label="New password"
            value={newPassword}
            onChange={(value) => {
              setNewPassword(value);
              if (resetErrors.password) {
                setResetErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            error={resetErrors.password}
            autoComplete="new-password"
            placeholder="Create a new password"
            showRequirements
          />

          <PasswordField
            id="reset-confirm-password"
            label="Confirm new password"
            value={confirmPassword}
            onChange={(value) => {
              setConfirmPassword(value);
              if (resetErrors.confirmPassword) {
                setResetErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            error={resetErrors.confirmPassword}
            autoComplete="new-password"
            placeholder="Re-enter your new password"
          />

          <Button
            type="submit"
            size="lg"
            className="h-12 w-full justify-between rounded-sm px-5 font-display text-sm font-medium shadow-none"
          >
            <span>Update concept password</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      )}

      {stage === "complete" && (
        <div className="space-y-6" role="status" aria-live="polite">
          <div className="border border-forest/30 bg-sage-wash/45 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <p className="section-kicker mb-1 text-forest">Concept reset confirmed</p>
                <h2 className="font-display text-lg font-semibold text-ink">
                  Your new password preview passed validation.
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  In production, your password hash would now be rotated on the server and existing
                  sessions refreshed. Return to sign in whenever you are ready.
                </p>
              </div>
            </div>
          </div>

          <Button
            asChild
            size="lg"
            className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none"
          >
            <Link to="/login">
              <span>Return to sign in</span>
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      )}
    </AuthLayout>
  );
}
