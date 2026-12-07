import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, HelpCircle, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { validateEmail } from "@/lib/auth-validation";
import { cn } from "@/lib/utils";

type ContactTopic =
  "general" | "product-labels" | "quality-transparency" | "shipping-concept" | "press-portfolio";

const CONTACT_TOPICS: { value: ContactTopic; label: string }[] = [
  { value: "general", label: "General storefront inquiry" },
  { value: "product-labels", label: "Product format & label questions" },
  { value: "quality-transparency", label: "Transparency & quality standards" },
  { value: "shipping-concept", label: "Shipping & returns policy model" },
  { value: "press-portfolio", label: "Portfolio & design feedback" },
];

type ContactErrors = Partial<Record<"fullName" | "email" | "subject" | "message", string>>;

export function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<ContactTopic>("general");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    email: string;
    subject: string;
    topicLabel: string;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your name.";
    }
    const emailError = validateEmail(email);
    if (emailError) {
      nextErrors.email = emailError;
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject for your inquiry.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const topicLabel =
      CONTACT_TOPICS.find((item) => item.value === topic)?.label ?? "General inquiry";

    setSubmittedRecord({
      fullName: fullName.trim(),
      email: email.trim(),
      subject: subject.trim(),
      topicLabel,
    });
    setFullName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="bg-background">
      {/* Editorial Contact Introduction */}
      <section aria-labelledby="contact-page-heading" className="border-b border-border bg-ivory">
        <div className="page-container py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              to="/"
              className="transition-colors hover:text-forest focus-visible:outline-none focus-visible:underline"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              Contact
            </span>
          </nav>

          <p className="section-kicker mb-3">Customer support &amp; studio inquiries</p>
          <h1
            id="contact-page-heading"
            className="max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
          >
            Straightforward help, answered in plain language.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
            Use this contact form to preview how Ossaryn organizes customer questions. Because
            Ossaryn is a fictional portfolio concept storefront, messages are validated locally in
            your browser and never transmitted to a real inbox.
          </p>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
            {/* Left Column: Illustrative Support Info & FAQ Shortcut */}
            <aside className="space-y-6">
              <div className="border border-border bg-card p-6">
                <p className="section-kicker mb-2">Customer support model</p>
                <h2 className="font-display text-lg font-semibold text-ink">
                  Illustrative support details
                </h2>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Concept placeholders only—no real phone line, street address, or commercial
                  support desk is active.
                </p>

                <dl className="mt-5 space-y-5 border-t border-border pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
                    <div>
                      <dt className="font-display text-xs font-semibold text-ink">
                        Placeholder support channel
                      </dt>
                      <dd className="mt-0.5 text-muted-foreground">
                        support@ossaryn-concept.example
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
                    <div>
                      <dt className="font-display text-xs font-semibold text-ink">
                        Illustrative response window
                      </dt>
                      <dd className="mt-0.5 text-muted-foreground">
                        Monday – Friday, 09:00 – 17:00 ET (concept model)
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
                    <div>
                      <dt className="font-display text-xs font-semibold text-ink">
                        Concept region
                      </dt>
                      <dd className="mt-0.5 text-muted-foreground">
                        Canada · Portfolio storefront demonstration
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* FAQ Shortcut Card */}
              <div className="border border-border bg-stone-wash/60 p-6">
                <div className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-sm font-semibold text-ink">
                      Looking for a quick answer?
                    </h2>
                    <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                      Our searchable Help &amp; FAQ covers products, orders, shipping, returns,
                      subscriptions, and customer accounts.
                    </p>
                  </div>
                </div>

                <ul className="mt-5 divide-y divide-border border-t border-border text-sm">
                  <li>
                    <Link
                      to="/faq"
                      className="flex min-h-11 items-center justify-between py-2.5 font-display text-xs font-medium text-forest transition-colors hover:text-ink"
                    >
                      <span>Visit Help &amp; FAQ</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/shipping-returns"
                      className="flex min-h-11 items-center justify-between py-2.5 font-display text-xs font-medium text-ink transition-colors hover:text-forest"
                    >
                      <span>Shipping &amp; Returns model</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="flex min-h-11 items-center justify-between py-2.5 font-display text-xs font-medium text-ink transition-colors hover:text-forest"
                    >
                      <span>Privacy Policy</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Column: Contact Form */}
            <div className="border border-border bg-card p-6 sm:p-10">
              <p className="section-kicker mb-2">Direct inquiry preview</p>
              <h2 className="font-display text-2xl font-semibold text-ink">Send us a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Please note that Ossaryn cannot provide medical advice or personalized supplement
                recommendations.
              </p>

              {submittedRecord ? (
                <div className="mt-7 space-y-6 border-t border-border pt-7" role="status">
                  <div className="border border-forest/30 bg-sage-wash/40 p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="section-kicker mb-1 text-forest">Inquiry preview confirmed</p>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          Thank you, {submittedRecord.fullName}.
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          Your message regarding{" "}
                          <span className="font-medium text-ink">
                            &ldquo;{submittedRecord.subject}&rdquo;
                          </span>{" "}
                          ({submittedRecord.topicLabel}) validated cleanly for{" "}
                          <span className="font-medium text-ink">{submittedRecord.email}</span>. No
                          email was transmitted in this frontend portfolio concept.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSubmittedRecord(null)}
                    className="h-11 rounded-sm border-border bg-transparent px-5 font-display text-xs font-medium text-ink shadow-none hover:bg-stone-wash"
                  >
                    Send another test message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-7 space-y-5 border-t border-border pt-7"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block font-display text-xs font-semibold text-ink"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder="Claire Mercer"
                        aria-invalid={Boolean(errors.fullName)}
                        className={cn(
                          "h-11 w-full rounded-sm border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                          errors.fullName ? "border-destructive" : "border-border",
                        )}
                      />
                      {errors.fullName && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block font-display text-xs font-semibold text-ink"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="name@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={cn(
                          "h-11 w-full rounded-sm border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                          errors.email ? "border-destructive" : "border-border",
                        )}
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-subject"
                        className="block font-display text-xs font-semibold text-ink"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => {
                          setSubject(e.target.value);
                          if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                        }}
                        placeholder="Question about Daily Essentials format"
                        aria-invalid={Boolean(errors.subject)}
                        className={cn(
                          "h-11 w-full rounded-sm border bg-background px-3.5 text-sm text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                          errors.subject ? "border-destructive" : "border-border",
                        )}
                      />
                      {errors.subject && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-topic"
                        className="block font-display text-xs font-semibold text-ink"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value as ContactTopic)}
                        className="h-11 w-full rounded-sm border border-border bg-background px-3.5 text-sm text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        {CONTACT_TOPICS.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block font-display text-xs font-semibold text-ink"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="How can we help?"
                      aria-invalid={Boolean(errors.message)}
                      className={cn(
                        "w-full rounded-sm border bg-background p-3.5 text-sm text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                        errors.message ? "border-destructive" : "border-border",
                      )}
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs font-medium text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 rounded-sm px-6 font-display text-sm font-medium shadow-none"
                  >
                    <span>Submit inquiry preview</span>
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
