import { useState, type FormEvent } from "react"
import {
  CheckCircle2,
  Globe,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react"
import { Button } from "./ui/button"
import { BlurFade } from "./ui/blur-fade"
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICES,
  SITE_DISPLAY,
  SITE_URL,
  whatsappUrl,
} from "../lib/site"

/**
 * Contact — form + click-to-call + WhatsApp + details.
 *
 * TODO (owner decision: form handler) — NO BACKEND EXISTS. On submit
 * this form only validates locally and shows a success state; nothing
 * is sent anywhere. The success state offers a mailto: fallback with
 * the message prefilled, so the visitor's email app sends it instead.
 * Until the owner picks a real form handler (e.g. Formspree, a server
 * endpoint, or a CRM), do NOT present this form as "sent" — the success
 * copy says the message is ready to send by email, not that it arrived.
 */
type Fields = {
  name: string
  contact: string
  service: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const EMPTY: Fields = { name: "", contact: "", service: "", message: "" }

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
  if (!fields.service) {
    errors.service = "Please choose a service."
  }
  if (fields.message.trim().length < 10) {
    errors.message = "Please tell us a little about what you need (at least 10 characters)."
  }
  return errors
}

const inputClass =
  "mt-1 min-h-11 w-full rounded-lg border border-cream-300 bg-cream-50 px-3 py-2 text-pine-900 placeholder:text-pine-400 aria-invalid:border-red-700"

export function Contact() {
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

  // mailto: fallback — prefilled from the form, opened by the visitor's
  // own email app (see TODO above: no backend exists yet).
  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Website enquiry — ${fields.service || "Zecsis Tech Solutions"}`,
  )}&body=${encodeURIComponent(
    `Name: ${fields.name}\nContact: ${fields.contact}\nService: ${fields.service}\n\n${fields.message}`,
  )}`

  const firstName = fields.name.trim().split(/\s+/)[0]

  return (
    <section id="contact" aria-label="Contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <BlurFade>
        <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
          Contact
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Tell us what you need.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-pine-700">
          Fill in the form, or skip it and call or WhatsApp us directly —
          whichever is easier.
        </p>
      </BlurFade>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        {/* Form (no backend — see TODO at the top of this file) */}
        <BlurFade delay={0.08} className="lg:col-span-3">
        <div className="h-full rounded-2xl border border-cream-300 bg-cream-50 p-6 sm:p-8">
          {submitted ? (
            <div role="status" className="flex min-h-80 flex-col items-start justify-center">
              <CheckCircle2 className="size-10 text-pine-600" aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-semibold">
                Thanks{firstName ? `, ${firstName}` : ""} — your message is ready to send.
              </h3>
              <p className="mt-2 text-pine-700">
                We don&apos;t have a form backend yet, so your message
                hasn&apos;t been sent — tap below and it will open in your
                email app, already filled in, ready to send to{" "}
                <a href={`mailto:${EMAIL}`} className="font-semibold text-pine-800 underline underline-offset-2">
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
                    `Hello Zecsis, I'm ${fields.name}. I'd like to talk about ${fields.service}: ${fields.message}`,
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
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-semibold text-pine-800">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    value={fields.name}
                    onChange={(e) => set("name", e.target.value)}
                    aria-invalid={Boolean(errors.name) || undefined}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-phone-email" className="text-sm font-semibold text-pine-800">
                    Phone or email
                  </label>
                  <input
                    id="contact-phone-email"
                    name="contact"
                    type="text"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210 or you@example.com"
                    value={fields.contact}
                    onChange={(e) => set("contact", e.target.value)}
                    aria-invalid={Boolean(errors.contact) || undefined}
                    aria-describedby={errors.contact ? "contact-phone-email-error" : undefined}
                    className={inputClass}
                  />
                  {errors.contact && (
                    <p id="contact-phone-email-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-service" className="text-sm font-semibold text-pine-800">
                  Service needed
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={fields.service}
                  onChange={(e) => set("service", e.target.value)}
                  aria-invalid={Boolean(errors.service) || undefined}
                  aria-describedby={errors.service ? "contact-service-error" : undefined}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Choose a service…
                  </option>
                  {SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="contact-service-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="text-sm font-semibold text-pine-800">
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us what you need — a problem to fix, a network to set up, a website, or ongoing support."
                  value={fields.message}
                  onChange={(e) => set("message", e.target.value)}
                  aria-invalid={Boolean(errors.message) || undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="mt-1 min-h-11 w-full rounded-lg border border-cream-300 bg-cream-50 px-3 py-2 text-pine-900 placeholder:text-pine-400 aria-invalid:border-red-700"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-sm font-medium text-red-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="mt-6 h-11 w-full px-6 text-base sm:w-auto">
                Review &amp; send
              </Button>
              <p className="mt-3 text-sm text-pine-600">
                No account, no spam — your message opens in your email app,
                ready to send.
              </p>
            </form>
          )}
        </div>
        </BlurFade>

        {/* Direct contact details */}
        <BlurFade delay={0.16} className="lg:col-span-2">
        <div>
          <h3 className="text-xl font-semibold">Reach us directly</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={PHONE_TEL}
                className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1 font-medium text-pine-800 hover:bg-cream-200"
              >
                <Phone className="size-5 shrink-0 text-pine-600" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1 font-medium text-pine-800 hover:bg-cream-200"
              >
                <MessageCircle className="size-5 shrink-0 text-pine-600" aria-hidden="true" />
                WhatsApp — {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1 font-medium text-pine-800 hover:bg-cream-200"
              >
                <Mail className="size-5 shrink-0 text-pine-600" aria-hidden="true" />
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={SITE_URL}
                className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1 font-medium text-pine-800 hover:bg-cream-200"
              >
                <Globe className="size-5 shrink-0 text-pine-600" aria-hidden="true" />
                {SITE_DISPLAY}
              </a>
            </li>
          </ul>
          <p className="mt-6 text-sm text-pine-600">
            {/* [PLACEHOLDER — needs owner input] — office address and business hours were not supplied; do not invent them. */}
            Office address: [PLACEHOLDER — needs owner input]
            <br />
            Business hours: [PLACEHOLDER — needs owner input]
          </p>
        </div>
        </BlurFade>
      </div>
    </section>
  )
}
