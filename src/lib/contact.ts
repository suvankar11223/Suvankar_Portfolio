export interface ContactValues {
  name: string;
  email: string;
  message: string;
  company?: string; // honeypot
}

export type ContactField = "name" | "email" | "message";

export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message || message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  return errors;
}

export function getFirstInvalidField(errors: ContactErrors): ContactField | null {
  const order: ContactField[] = ["name", "email", "message"];
  for (const field of order) {
    if (errors[field]) return field;
  }
  return null;
}

export function buildMailtoHref(toEmail: string, values: ContactValues): string {
  const subject = encodeURIComponent(
    `Portfolio inquiry from ${values.name.trim() || "visitor"}`
  );
  const body = encodeURIComponent(
    `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
  );
  return `mailto:${toEmail}?subject=${subject}&body=${body}`;
}
