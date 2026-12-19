"use client";

import { useRef, useState } from "react";
import { SITE_CONFIG } from "@/content/profile";
import {
  buildMailtoHref,
  type ContactErrors,
  type ContactField,
  getFirstInvalidField,
  validateContact,
} from "@/lib/contact";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent"; firstName: string }
  | { status: "mailto_opened"; mailtoHref: string }
  | { status: "error"; mailtoHref: string };

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const endpoint = SITE_CONFIG.formEndpoint;
  const hasEndpoint = Boolean(endpoint);

  const focusField = (field: ContactField) => {
    if (field === "name") nameRef.current?.focus();
    else if (field === "email") emailRef.current?.focus();
    else messageRef.current?.focus();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto row remains accessible
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const values = { name, email, message, company };
    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    const firstInvalid = getFirstInvalidField(nextErrors);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    const firstName = name.trim().split(/\s+/)[0] || "there";

    // Honeypot filled: do not send, show normal success screen
    if (company.trim()) {
      setSubmitState({ status: "sent", firstName });
      return;
    }

    const mailtoHref = buildMailtoHref(SITE_CONFIG.email, values);

    if (!hasEndpoint) {
      window.location.href = mailtoHref;
      setSubmitState({ status: "mailto_opened", mailtoHref });
      return;
    }

    setSubmitState({ status: "submitting" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        setSubmitState({ status: "error", mailtoHref });
        return;
      }
      setSubmitState({ status: "sent", firstName });
    } catch {
      setSubmitState({ status: "error", mailtoHref });
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setCompany("");
    setErrors({});
    setSubmitState({ status: "idle" });
  };

  const rows = [
    {
      label: "Email",
      value: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/suvankar-nayak-b40720295",
      href: SITE_CONFIG.linkedinUrl,
      external: true,
    },
    {
      label: "GitHub",
      value: `github.com/${SITE_CONFIG.githubHandle}`,
      href: SITE_CONFIG.githubUrl,
      external: true,
    },
    {
      label: "Résumé",
      value: "Suvankar_Nayak_Resume.pdf",
      href: SITE_CONFIG.resumePath,
      external: true,
    },
  ];

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      {/* Left: one sentence + 4 rows + Copy email */}
      <div className="min-w-0 lg:col-span-6">
        <p className="max-w-[46ch] text-base leading-relaxed text-[var(--graphite)] sm:text-lg">
          Open to software engineering, backend systems, and applied ML roles. Reach
          out directly or use the form.
        </p>

        <ul className="mt-8 divide-y divide-[var(--grid)] border-y border-[var(--grid)]">
          {rows.map((row) => (
            <li key={row.label}>
              <a
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noopener noreferrer" : undefined}
                className="group flex min-h-[52px] items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-[var(--vermilion-ink)]"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
                  {row.label}
                </span>
                <span className="flex items-center gap-2 truncate font-medium text-[var(--carbon)] group-hover:text-[var(--vermilion-ink)]">
                  <span className="truncate">{row.value}</span>
                  <span
                    className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="min-h-[44px] cursor-pointer border border-[var(--carbon)] px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)] transition-colors hover:bg-[var(--carbon)] hover:text-[var(--paper)]"
          >
            {copied ? "Email copied" : "Copy email"}
          </button>
        </div>
      </div>

      {/* Right: Form */}
      <div className="min-w-0 lg:col-span-6">
        {submitState.status === "sent" ? (
          <div
            role="status"
            className="border border-[var(--grid)] bg-[var(--white)] p-6 sm:p-8"
          >
            <p className="font-display text-2xl font-semibold text-[var(--carbon)]">
              Thanks, {submitState.firstName}.
            </p>
            <p className="mt-2 text-sm text-[var(--graphite)]">
              Your message has been received.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="mt-6 min-h-[44px] cursor-pointer border border-[var(--carbon)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)] hover:bg-[var(--carbon)] hover:text-[var(--paper)]"
            >
              Send another
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-5 border border-[var(--grid)] bg-[var(--white)] p-6 sm:p-8"
          >
            {/* Honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)]"
              >
                Name
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={`mt-2 block w-full rounded-[2px] border bg-[var(--white)] px-3.5 py-2.5 text-sm text-[var(--carbon)] ${
                  errors.name ? "border-[var(--vermilion)]" : "border-[var(--grid)]"
                }`}
              />
              {errors.name ? (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="mt-1.5 font-mono text-xs text-[var(--vermilion-ink)]"
                >
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)]"
              >
                Email
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                className={`mt-2 block w-full rounded-[2px] border bg-[var(--white)] px-3.5 py-2.5 text-sm text-[var(--carbon)] ${
                  errors.email ? "border-[var(--vermilion)]" : "border-[var(--grid)]"
                }`}
              />
              {errors.email ? (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1.5 font-mono text-xs text-[var(--vermilion-ink)]"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)]"
                >
                  Message
                </label>
                <span className="font-mono text-[11px] text-[var(--graphite)]">
                  {message.length}/2000
                </span>
              </div>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`mt-2 block w-full rounded-[2px] border bg-[var(--white)] px-3.5 py-2.5 text-sm text-[var(--carbon)] ${
                  errors.message ? "border-[var(--vermilion)]" : "border-[var(--grid)]"
                }`}
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 font-mono text-xs text-[var(--vermilion-ink)]"
                >
                  {errors.message}
                </p>
              ) : null}
            </div>

            {submitState.status === "error" ? (
              <div
                role="alert"
                className="border border-[var(--vermilion)] bg-[var(--paper)] p-3 font-mono text-xs text-[var(--carbon)]"
              >
                Couldn&apos;t send that.{" "}
                <a
                  href={submitState.mailtoHref}
                  className="text-[var(--vermilion-ink)] underline underline-offset-4"
                >
                  Open in your email app instead ↗
                </a>
              </div>
            ) : null}

            {submitState.status === "mailto_opened" ? (
              <div
                role="status"
                className="border border-[var(--grid)] bg-[var(--paper)] p-3 font-mono text-xs text-[var(--carbon)]"
              >
                Your email app should open with this draft.{" "}
                <a
                  href={submitState.mailtoHref}
                  className="text-[var(--vermilion-ink)] underline underline-offset-4"
                >
                  Retry ↗
                </a>{" "}
                or copy{" "}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-pointer underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </button>
                .
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitState.status === "submitting"}
              className="min-h-[44px] w-full cursor-pointer bg-[var(--carbon)] px-5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:bg-[var(--vermilion)] disabled:opacity-50"
            >
              {submitState.status === "submitting"
                ? "Sending..."
                : hasEndpoint
                ? "Send message"
                : "Open in my email app"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
