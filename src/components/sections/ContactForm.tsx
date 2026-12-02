"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, Loader2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  contactEndpoint,
  limits,
  mailtoHref,
  sendContact,
  validate,
  type ContactPayload,
} from "@/lib/contact";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<keyof ContactPayload, string>>;

const empty: ContactPayload = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const set = (key: keyof ContactPayload) => (v: string) => {
    setValues((s) => ({ ...s, [key]: v }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    // Not configured yet: hand off to the visitor's email app instead.
    if (!contactEndpoint) {
      window.location.href = mailtoHref(site.email, values);
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      await sendContact(values, honeypot);
      setStatus("success");
      setValues(empty);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : String(err));
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="sent"
          role="status"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="flex h-full min-h-80 flex-col items-center justify-center text-center"
        >
          <span className="grid size-14 place-items-center rounded-full border border-success/30 bg-success/10 text-success">
            <Check className="size-6" />
          </span>
          <p className="mt-5 text-lg font-medium">Message sent — thank you!</p>
          <p className="mt-2 max-w-sm text-sm text-fg-muted">
            I&apos;ll get back to you as soon as I can.
          </p>
          <Button variant="secondary" size="sm" className="mt-6" onClick={() => setStatus("idle")}>
            Send another
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={onSubmit}
          aria-busy={status === "submitting"}
          className="grid gap-5 sm:grid-cols-2"
        >
          <Field
            label="Name"
            name="name"
            value={values.name}
            onChange={set("name")}
            error={errors.name}
            placeholder="Your name"
            autoComplete="name"
            maxLength={limits.name}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            value={values.email}
            onChange={set("email")}
            error={errors.email}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <Field
            label="Subject"
            name="subject"
            optional
            value={values.subject}
            onChange={set("subject")}
            placeholder="What's it about?"
            maxLength={limits.subject}
            className="sm:col-span-2"
          />
          <Field
            label="Message"
            name="message"
            textarea
            value={values.message}
            onChange={set("message")}
            error={errors.message}
            placeholder="Tell me a bit about your project or idea…"
            maxLength={limits.message}
            className="sm:col-span-2"
          />

          {/* Honeypot: hidden from people, tempting for bots. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Leave this empty
              <input
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>

          <AnimatePresence>
            {status === "error" && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200 sm:col-span-2"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>
                  {serverError}{" "}
                  <a href={mailtoHref(site.email, values)} className="underline underline-offset-2">
                    Email me instead
                  </a>
                  .
                </span>
              </motion.p>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
            <p className="text-xs text-fg-subtle">
              {contactEndpoint
                ? "I usually reply within a few days."
                : "Opens your email app with the message pre-filled."}
            </p>
            <Button type="submit" size="lg" disabled={status === "submitting"}>
              {status === "submitting" ? (
                <>
                  Sending <Loader2 className="size-4 animate-spin" />
                </>
              ) : contactEndpoint ? (
                <>
                  Send message
                  <Send className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </>
              ) : (
                <>
                  Send via email <Mail className="size-4" />
                </>
              )}
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  textarea,
  optional,
  className,
  ...props
}: {
  label: string;
  name: keyof ContactPayload;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  textarea?: boolean;
  optional?: boolean;
  className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "name">) {
  const id = `contact-${name}`;
  const errId = `${id}-error`;
  const cls = cn(
    "w-full rounded-xl border bg-bg/70 px-4 py-3 text-sm text-fg placeholder:text-fg-subtle transition-all duration-200 outline-none focus:ring-4",
    error
      ? "border-red-500/60 focus:border-red-500/70 focus:ring-red-500/15"
      : "border-border hover:border-border-strong focus:border-accent/60 focus:ring-accent/15",
  );
  const shared = {
    id,
    name,
    value,
    "aria-invalid": !!error || undefined,
    "aria-describedby": error ? errId : undefined,
    "aria-required": !optional || undefined,
    className: cls,
  };

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-fg-muted">
        {label}
        {optional && <span className="text-xs font-normal text-fg-subtle">optional</span>}
      </label>
      {textarea ? (
        <textarea
          {...shared}
          rows={5}
          placeholder={props.placeholder}
          maxLength={props.maxLength}
          onChange={(e) => onChange(e.target.value)}
          className={cn(cls, "resize-none")}
        />
      ) : (
        <input {...shared} {...props} onChange={(e) => onChange(e.target.value)} />
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs text-red-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
