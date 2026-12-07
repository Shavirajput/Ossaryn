export type PasswordRequirement = {
  id: "length" | "letter" | "number" | "specialOrUpper";
  label: string;
  met: boolean;
};

export type LoginFormValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type LoginFormErrors = Partial<Record<"email" | "password", string>>;

export type RegistrationFormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};

export type RegistrationFormErrors = Partial<
  Record<"fullName" | "email" | "password" | "confirmPassword" | "acceptTerms", string>
>;

export type ResetPasswordValues = {
  password: string;
  confirmPassword: string;
};

export type ResetPasswordErrors = Partial<Record<"password" | "confirmPassword", string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Please enter your email address.";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Please enter a valid email address (for example, name@example.com).";
  }
  return undefined;
}

export function getPasswordRequirements(password: string): PasswordRequirement[] {
  return [
    {
      id: "length",
      label: "At least 8 characters",
      met: password.length >= 8,
    },
    {
      id: "letter",
      label: "Includes a letter",
      met: /[a-zA-Z]/.test(password),
    },
    {
      id: "number",
      label: "Includes a number",
      met: /\d/.test(password),
    },
    {
      id: "specialOrUpper",
      label: "Includes an uppercase letter or symbol",
      met: /[A-Z]/.test(password) || /[^a-zA-Z0-9]/.test(password),
    },
  ];
}

export function isPasswordStrongEnough(password: string): boolean {
  return getPasswordRequirements(password).every((req) => req.met);
}

export function validateLoginForm(
  values: Pick<LoginFormValues, "email" | "password">,
): LoginFormErrors {
  const errors: LoginFormErrors = {};

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.password) {
    errors.password = "Please enter your password.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  return errors;
}

export function validateRegistrationForm(values: RegistrationFormValues): RegistrationFormErrors {
  const errors: RegistrationFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Full name should be at least 2 characters.";
  }

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.password) {
    errors.password = "Please create a password.";
  } else if (!isPasswordStrongEnough(values.password)) {
    errors.password = "Please meet all password requirements listed below.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!values.acceptTerms) {
    errors.acceptTerms = "Please review and accept the concept terms and privacy notice.";
  }

  return errors;
}

export function validateResetPasswordForm(values: ResetPasswordValues): ResetPasswordErrors {
  const errors: ResetPasswordErrors = {};

  if (!values.password) {
    errors.password = "Please enter a new password.";
  } else if (!isPasswordStrongEnough(values.password)) {
    errors.password = "Please meet all password requirements listed below.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your new password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
