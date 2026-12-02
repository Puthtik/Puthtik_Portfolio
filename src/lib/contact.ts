/**
 * Contact form delivery via Formspree (https://formspree.io).
 * Set NEXT_PUBLIC_FORMSPREE_FORM_ID to the ID from your form's endpoint
 * (https://formspree.io/f/<FORM_ID>). Without it, the form falls back to
 * opening the visitor's email app with the message pre-filled.
 */
const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim();

export const contactEndpoint = formId ? `https://formspree.io/f/${formId}` : null;

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export const limits = { name: 100, subject: 150, message: 5000 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(p: ContactPayload): Partial<Record<keyof ContactPayload, string>> {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  if (!p.name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(p.email.trim())) errors.email = "Please enter a valid email address.";
  if (p.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

/** Sends the message. Throws an Error with a user-readable message on failure. */
export async function sendContact(p: ContactPayload, honeypot: string): Promise<void> {
  if (!contactEndpoint) throw new Error("Contact form is not configured.");

  const res = await fetch(contactEndpoint, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      name: p.name.trim(),
      email: p.email.trim(),
      _replyto: p.email.trim(),
      _subject: p.subject.trim() ? `Portfolio: ${p.subject.trim()}` : "New portfolio message",
      message: p.message.trim(),
      _gotcha: honeypot, // spam trap — Formspree drops submissions where this is filled
    }),
  });

  if (!res.ok) {
    let msg = "Something went wrong sending your message. Please try again or email me directly.";
    try {
      const data = (await res.json()) as { errors?: { message?: string }[] };
      const detail = data.errors?.map((e) => e.message).filter(Boolean).join(" ");
      if (detail) msg = detail;
    } catch {
      /* non-JSON response */
    }
    throw new Error(msg);
  }
}

export function mailtoHref(to: string, p: ContactPayload) {
  const subject = p.subject.trim() || "Hello from your portfolio";
  const body = `${p.message.trim()}\n\n— ${p.name.trim()} (${p.email.trim()})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
