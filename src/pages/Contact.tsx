import { useEffect } from "react"
import { Mail, MessageCircle, Phone } from "lucide-react"
import { ContactForm } from "../components/ContactForm"
import { Faq } from "../components/Faq"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { UrgencyStrip } from "./Process"
import { BlurFade } from "../components/ui/blur-fade"
import {
  EMAIL,
  FAQ_ALL,
  LOCAL_BUSINESS_JSON_LD,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_DISPLAY,
  SITE_URL,
  whatsappUrl,
} from "../lib/site"

/*
 * Contact `/contact` — direct channels FIRST (Call / WhatsApp /
 * Email as three large cards, phone number at display size),
 * shortened form (ContactForm), address + hours placeholder, full
 * FAQ (6 questions), urgency strip. LocalBusiness JSON-LD here (and
 * on Home) — name, phone, email, URL; no address until the owner
 * supplies it.
 */

const CHANNELS = [
  {
    icon: Phone,
    title: "Call",
    detail: PHONE_DISPLAY,
    href: PHONE_TEL,
    note: "Talk to a real engineer — no sales queue.",
    label: `Call ${PHONE_DISPLAY}`,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: PHONE_DISPLAY,
    href: whatsappUrl(),
    note: "Message us — we'll reply as soon as we can.",
    label: `WhatsApp ${PHONE_DISPLAY}`,
    external: true,
  },
  {
    icon: Mail,
    title: "Email",
    detail: EMAIL,
    href: `mailto:${EMAIL}`,
    note: "Tell us what you need, in as much detail as you like.",
    label: `Email ${EMAIL}`,
  },
]

export default function Contact() {
  useEffect(() => {
    document.title = "Contact — Zecsis Tech Solutions"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "Contact Zecsis Tech Solutions: call +91 98765 43210, WhatsApp, or email contact@zecsis.com — a real engineer will answer.",
      )
    }
  }, [])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
      />

      {/* Hero — shorter network band */}
      <section aria-label="Contact" className="relative overflow-hidden bg-pine-800">
        <NetworkCanvas
          variant="contact"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-16 sm:pt-28 sm:pb-20">
          <p className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
            Contact
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-[44px] leading-[0.95] font-semibold tracking-[-0.03em] text-cream-100 sm:text-6xl lg:text-7xl">
            Tell us what <em className="text-gold-400 italic">you need.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pine-100">
            Call, WhatsApp or email — whichever is easiest. Or fill in the
            short form below and we&apos;ll call you back.
          </p>
        </div>
      </section>

      {/* Direct channels first — three large cards, phone at display size */}
      <section aria-label="Direct contact channels" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <BlurFade>
          <SectionHeading
            number="01"
            eyebrow="Reach us directly"
            title="Three ways in. Pick one."
            tone="cream"
          />
        </BlurFade>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {CHANNELS.map((channel, i) => (
            <li key={channel.title}>
              <BlurFade delay={i * 0.06} className="h-full">
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  aria-label={channel.label}
                  className="flex h-full min-h-11 flex-col rounded-2xl border border-cream-300 bg-cream-50 p-6 transition-colors hover:border-gold-500/60 hover:bg-cream-100 sm:p-8"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-gold-500/50 bg-cream-100">
                    <channel.icon className="size-5 text-pine-800" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-sm font-semibold tracking-widest text-pine-600 uppercase">
                    {channel.title}
                  </span>
                  <span className="mt-2 font-display text-2xl leading-tight font-semibold break-words text-pine-900 sm:text-3xl">
                    {channel.detail}
                  </span>
                  <span className="mt-2 text-pine-700">{channel.note}</span>
                </a>
              </BlurFade>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-pine-700">
          Website:{" "}
          <a href={SITE_URL} className="font-semibold text-pine-800 underline underline-offset-4">
            {SITE_DISPLAY}
          </a>
        </p>
      </section>

      {/* Shortened form */}
      <section aria-label="Send us a message" className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurFade>
              <SectionHeading
                number="02"
                eyebrow="Or write to us"
                title="Send a message."
                tone="cream"
                compact
              />
              <p className="mt-4 max-w-prose text-lg text-pine-700">
                Three fields, that&apos;s it. We&apos;ll call you back — a
                real engineer, not a sales queue.
              </p>
            </BlurFade>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Office address + business hours — placeholder, nothing invented */}
      <section aria-label="Office and hours" className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24">
        <div className="rounded-2xl border border-dashed border-gold-500/60 bg-cream-50 p-6 sm:p-8">
          <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
            Visit us
          </p>
          <p className="mt-3 max-w-prose text-lg text-pine-700">
            Office address: [PLACEHOLDER — needs owner input]
            <br />
            Business hours: [PLACEHOLDER — needs owner input]
          </p>
        </div>
      </section>

      {/* Full FAQ — 6 questions */}
      <section aria-label="Frequently asked questions" className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24">
        <BlurFade>
          <SectionHeading
            number="03"
            eyebrow="FAQ"
            title="Questions, answered."
            tone="cream"
          />
        </BlurFade>
        <div className="mt-10 max-w-3xl">
          <Faq items={FAQ_ALL} />
        </div>
      </section>

      <UrgencyStrip />
    </>
  )
}
