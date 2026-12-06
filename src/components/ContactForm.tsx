import { useState, type FormEvent } from "react"
import { CheckCircle2, Mail, MessageCircle } from "lucide-react"
import { CONTACT_FORM_ENDPOINT, EMAIL, whatsappUrl } from "../lib/site"

/**
 * ContactForm — shortened form: name + how to reach you + what you need.
 * Posts JSON to `CONTACT_FORM_ENDPOINT` (Formspree / Getform via
 * `VITE_CONTACT_ENDPOINT`) when configured, with full loading/error
 * handling and a confirmed callback state. When no endpoint is configured
 * at build time (or if a network error occurs), it remains honest and
 * provides prefilled email (`mailto:`) and WhatsApp actions.
 */
type Fields = { name: string; contact: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type SubmitState = "idle" | "submitting" | "sent" | "fallback"

const EMPTY: Fields = { name: "", contact: "", message: "" }

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  if (fields.name.trim().length < 2) {
    errors.name = "Please enter your name."
  }
  const contact = fields.contact.trim()
  if (!contact) {
    errors.contact = "Please enter a phone number or email address."
  } else if (contact.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      errors.contact = "That email address doesn't look right. Please check it."
    }
  } else {
    const digits = contact.replace(/[^0-9]/g, "")
    if (
      !/^[+0-9][0-9\s-]*$/.test(contact) ||
      digits.length < 7 ||
      digits.length > 15
    ) {
      errors.contact = "Please enter a valid phone number (at least 7 digits)."
    }
  }
  if (fields.message.trim().length < 10) {
    errors.message =
      "Please tell us a little about what you need (at least 10 characters)."
  }
  return errors
}

const inputClass =
  "mt-1.5 min-h-11 w-full rounded-[11px] bg-cream-100/70 px-3.5 py-2.5 text-pine-900 ring-1 ring-cream-300 placeholder:text-pine-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-800 aria-invalid:ring-red-700"

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<SubmitState>("idle")
  const [submitError, setSubmitError] = useState<string | null>(null)

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
    if (submitError) setSubmitError(null)
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate(fields)
    setErrors(next)
    if (Object.keys(next).length > 0) return

    if (!CONTACT_FORM_ENDPOINT) {
      setState("fallback")
      return
    }

    setState("submitting")
    setSubmitError(null)
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: fields.name.trim(),
          contact: fields.contact.trim(),
          message: fields.message.trim(),
        }),
      })
      if (!res.ok) {
        throw new Error(`Submission failed with status ${res.status}`)
      }
      setState("sent")
    } catch {
      setState("idle")
      setSubmitError(
        "We couldn't reach the form service right now. You can send via email or WhatsApp below.",
      )
    }
  }

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Website enquiry: Zecsis Tech Solutions",
  )}&body=${encodeURIComponent(
    `Name: ${fields.name}\nContact: ${fields.contact}\n\n${fields.message}`,
  )}`

  const firstName = fields.name.trim().split(/\s+/)[0]

  if (state === "sent") {
    return (
      <div
        role="status"
        className="flex min-h-80 flex-col items-start justify-center rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8"
      >
        <CheckCircle2 className="size-10 text-pine-700" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">
          Thanks{firstName ? `, ${firstName}` : ""}. We&apos;ve got your message.
        </h3>
        <p className="mt-2 max-w-prose text-pine-700">
          We&apos;ll call you back: a real engineer, not a sales queue. If
          it&apos;s urgent, message us on WhatsApp or call us directly.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl(
              `Hello Zecsis, I'm ${fields.name}. ${fields.message}`,
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-pine-800 px-6 py-3 text-base font-semibold text-cream-100 hover:bg-pine-700"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Message on WhatsApp
          </a>
          <button
            type="button"
            className="min-h-11 rounded-lg px-2 font-semibold text-pine-800 underline underline-offset-4 hover:text-pine-600"
            onClick={() => {
              setFields(EMPTY)
              setErrors({})
              setSubmitError(null)
              setState("idle")
            }}
          >
            Send another message
          </button>
        </div>
      </div>
    )
  }

  if (state === "fallback") {
    return (
      <div
        role="status"
        className="flex min-h-80 flex-col items-start justify-center rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8"
      >
        <CheckCircle2 className="size-10 text-pine-700" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">
          Ready to send{firstName ? `, ${firstName}` : ""}.
        </h3>
        <p className="mt-2 max-w-prose text-pine-700">
          Tap below to open your message in your email app, prefilled for{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold text-pine-800 underline underline-offset-2"
          >
            {EMAIL}
          </a>
          , or send it straight on WhatsApp. We&apos;ll call you back: a real
          engineer, not a sales queue.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={mailtoHref}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-pine-800 px-6 py-3 text-base font-semibold text-cream-100 hover:bg-pine-700"
          >
            <Mail className="size-5" aria-hidden="true" />
            Send via email
          </a>
          <a
            href={whatsappUrl(
              `Hello Zecsis, I'm ${fields.name}. ${fields.message}`,
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 px-2 font-semibold text-pine-800 underline underline-offset-4 hover:text-pine-600"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Send on WhatsApp
          </a>
        </div>
        <button
          type="button"
          className="mt-4 min-h-11 rounded-lg px-2 text-sm font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900"
          onClick={() => {
            setFields(EMPTY)
            setErrors({})
            setSubmitError(null)
            setState("idle")
          }}
        >
          Edit or start a new message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={state === "submitting"}
      className="rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="text-sm font-semibold text-pine-800"
          >
            Your name
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name) || undefined}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p
              id="cf-name-error"
              className="mt-1.5 text-sm font-medium text-red-700"
              role="alert"
            >
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="cf-contact"
            className="text-sm font-semibold text-pine-800"
          >
            How can we reach you?
          </label>
          <input
            id="cf-contact"
            name="contact"
            type="text"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            value={fields.contact}
            onChange={(e) => set("contact", e.target.value)}
            aria-invalid={Boolean(errors.contact) || undefined}
            aria-describedby={errors.contact ? "cf-contact-error" : undefined}
            className={inputClass}
          />
          {errors.contact && (
            <p
              id="cf-contact-error"
              className="mt-1.5 text-sm font-medium text-red-700"
              role="alert"
            >
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="cf-message"
          className="text-sm font-semibold text-pine-800"
        >
          What do you need?
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder="Tell us what you need: a problem to fix, a network to set up, a website, or ongoing support."
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message) || undefined}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
          className={inputClass}
        />
        {errors.message && (
          <p
            id="cf-message-error"
            className="mt-1.5 text-sm font-medium text-red-700"
            role="alert"
          >
            {errors.message}
          </p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 rounded-[11px] bg-cream-100 p-4 text-sm text-red-800 ring-1 ring-red-700/30"
        >
          <p>{submitError}</p>
          <div className="mt-2 flex flex-wrap gap-4">
            <a
              href={mailtoHref}
              className="font-semibold text-pine-800 underline underline-offset-4"
            >
              Open in email app
            </a>
            <a
              href={whatsappUrl(
                `Hello Zecsis, I'm ${fields.name}. ${fields.message}`,
              )}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-pine-800 underline underline-offset-4"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-pine-800 px-6 py-3 text-base font-semibold text-cream-100 transition-colors hover:bg-pine-700 disabled:opacity-60 sm:w-auto"
      >
        {state === "submitting" ? "Sending..." : "Send my message"}
      </button>
      <p className="mt-3 text-sm text-pine-600">
        {CONTACT_FORM_ENDPOINT
          ? "We'll call you back: a real engineer, not a sales queue."
          : "Opens in your email app or WhatsApp, ready to send."}
      </p>
    </form>
  )
}

export default ContactForm
