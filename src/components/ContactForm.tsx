import { useState, type FormEvent } from "react"
import { CheckCircle2, Mail, MessageCircle } from "lucide-react"
import { EMAIL, whatsappUrl } from "../lib/site"

/**
 * ContactForm — shortened form: name + how to reach you + what you
 * need. No backend exists yet (owner decision: form handler), so on
 * submit this validates locally and shows a success state that states
 * what happens next — "We'll call you back — a real engineer, not a
 * sales queue" — and offers a mailto: fallback with the message
 * prefilled, plus WhatsApp. It does NOT claim the message was sent.
 * The button is never worded "Review & send".
 */
type Fields = { name: string; contact: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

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
      errors.contact = "That email address doesn't look right — please check it."
    }
  } else {
    const digits = contact.replace(/[^0-9]/g, "")
    if (!/^[+0-9][0-9\s-]*$/.test(contact) || digits.length < 7 || digits.length > 15) {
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
  "mt-1 min-h-11 w-full rounded-lg border border-cream-300 bg-cream-50 px-3 py-2 text-pine-900 placeholder:text-pine-400 aria-invalid:border-red-700"

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate(fields)
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(true)
  }

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Website enquiry — Zecsis Tech Solutions",
  )}&body=${encodeURIComponent(
    `Name: ${fields.name}\nContact: ${fields.contact}\n\n${fields.message}`,
  )}`

  const firstName = fields.name.trim().split(/\s+/)[0]

  if (submitted) {
    return (
      <div role="status" className="flex min-h-80 flex-col items-start justify-center rounded-2xl border border-cream-300 bg-cream-50 p-6 sm:p-8">
        <CheckCircle2 className="size-10 text-pine-600" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">
          Thanks{firstName ? `, ${firstName}` : ""} — we&apos;ll call you back.
        </h3>
        <p className="mt-2 text-pine-700">
          We&apos;ll call you back — a real engineer, not a sales queue.
          We don&apos;t have a form backend yet, so your message hasn&apos;t
          been sent — tap below and it will open in your email app, already
          filled in, ready to send to{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold text-pine-800 underline underline-offset-2"
          >
            {EMAIL}
          </a>
          . Or reach us instantly on WhatsApp instead.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-pine-800 px-6 py-3 text-base font-semibold text-pine-800 hover:bg-cream-200"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Send on WhatsApp
          </a>
        </div>
        <button
          type="button"
          className="mt-4 min-h-11 rounded-lg px-2 font-semibold text-pine-800 underline underline-offset-4 hover:text-pine-600"
          onClick={() => {
            setFields(EMPTY)
            setErrors({})
            setSubmitted(false)
          }}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-cream-300 bg-cream-50 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-semibold text-pine-800">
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
            <p id="cf-name-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-contact" className="text-sm font-semibold text-pine-800">
            How can we reach you?
          </label>
          <input
            id="cf-contact"
            name="contact"
            type="text"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210 or you@example.com"
            value={fields.contact}
            onChange={(e) => set("contact", e.target.value)}
            aria-invalid={Boolean(errors.contact) || undefined}
            aria-describedby={errors.contact ? "cf-contact-error" : undefined}
            className={inputClass}
          />
          {errors.contact && (
            <p id="cf-contact-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-message" className="text-sm font-semibold text-pine-800">
          What do you need?
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder="Tell us what you need — a problem to fix, a network to set up, a website, or ongoing support."
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message) || undefined}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
          className="mt-1 min-h-11 w-full rounded-lg border border-cream-300 bg-cream-50 px-3 py-2 text-pine-900 placeholder:text-pine-400 aria-invalid:border-red-700"
        />
        {errors.message && (
          <p id="cf-message-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-pine-800 px-6 py-3 text-base font-semibold text-cream-100 hover:bg-pine-700 sm:w-auto"
      >
        Send my message
      </button>
      <p className="mt-3 text-sm text-pine-600">
        We&apos;ll call you back — a real engineer, not a sales queue. No
        account, no spam — your message opens in your email app, ready to
        send.
      </p>
    </form>
  )
}

export default ContactForm
