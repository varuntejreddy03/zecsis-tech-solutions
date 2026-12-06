import { useEffect } from "react"
import { Link } from "react-router-dom"
import { Mail, MessageCircle, Phone } from "lucide-react"
import { ContactForm } from "../components/ContactForm"
import { Faq } from "../components/Faq"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { ShowcaseImage } from "../components/ShowcaseImage"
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

const CHANNELS = [
  {
    icon: Phone,
    iconColor: "text-amber-700",
    title: "Call",
    detail: PHONE_DISPLAY,
    href: PHONE_TEL,
    note: "Talk to a real engineer. No sales queue.",
    label: `Call ${PHONE_DISPLAY}`,
  },
  {
    icon: MessageCircle,
    iconColor: "text-teal-700",
    title: "WhatsApp",
    detail: PHONE_DISPLAY,
    href: whatsappUrl(),
    note: "Message us, we reply as soon as we can.",
    label: `WhatsApp ${PHONE_DISPLAY}`,
    external: true,
  },
  {
    icon: Mail,
    iconColor: "text-blue-700",
    title: "Email",
    detail: EMAIL,
    href: `mailto:${EMAIL}`,
    note: "Tell us what you need.",
    label: `Email ${EMAIL}`,
  },
]

export default function Contact() {
  useEffect(() => {
    document.title = "Contact | Zecsis Tech Solutions"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "Contact Zecsis Tech Solutions. Call +91 98765 43210, WhatsApp, or email contact@zecsis.com. A real engineer will answer.",
      )
    }
  }, [])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
      />

      {/* Split hero: direct info + live network on left, form right above the fold */}
      <section aria-label="Contact" className="relative overflow-hidden bg-pine-900">
        <NetworkCanvas
          variant="contact"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16 sm:pt-36 sm:pb-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <nav aria-label="Breadcrumb" className="text-sm text-pine-200">
                <Link to="/" className="hover:text-cream-100 hover:underline underline-offset-4">
                  Home
                </Link>
                <span aria-hidden="true" className="mx-2 text-pine-400">/</span>
                <span className="text-cream-100">Contact</span>
              </nav>
              <h1 className="mt-5 font-display text-[38px] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-5xl lg:text-[56px]">
                Tell us what you{" "}
                <span className="text-gold-400">need.</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-pine-100 sm:text-lg">
                Call, WhatsApp or email, whichever is easiest. Or send a short
                note right here and we&apos;ll call you back.
              </p>

              <dl className="mt-8 space-y-4 border-t border-gold-500/25 pt-6 text-sm">
                <div>
                  <dt className="text-pine-200">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={PHONE_TEL}
                      className="font-display text-2xl font-semibold tabular-nums text-cream-100 hover:text-gold-400"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-pine-200">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-base font-medium text-cream-100 underline underline-offset-4 hover:text-gold-400"
                    >
                      {EMAIL}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Direct channels — three cards */}
      <section aria-label="Direct contact channels" className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <BlurFade>
          <SectionHeading
            number="01"
            title="Three ways in. Pick one."
            tone="cream"
          />
        </BlurFade>
        <ul className="mt-8 grid items-start gap-4 sm:mt-10 md:grid-cols-3">
          {CHANNELS.map((channel, i) => (
            <li key={channel.title}>
              <BlurFade delay={i * 0.06} className="h-full">
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  aria-label={channel.label}
                  className="flex h-full min-h-11 flex-col rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 transition-colors hover:bg-cream-100 hover:ring-gold-500/60 sm:p-7"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-pine-800">
                    <channel.icon className={`size-[18px] shrink-0 ${channel.iconColor}`} aria-hidden="true" />
                    {channel.title}
                  </span>
                  <span className="mt-2 font-display text-xl leading-tight font-semibold break-words tabular-nums text-pine-900 sm:text-2xl">
                    {channel.detail}
                  </span>
                  <span className="mt-1.5 text-[15px] text-pine-700">{channel.note}</span>
                </a>
              </BlurFade>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] text-pine-700">
          Website:{" "}
          <a href={SITE_URL} className="font-semibold text-pine-800 underline underline-offset-4">
            {SITE_DISPLAY}
          </a>
        </p>
      </section>

      {/* Office address + business hours placeholder paired with studio visual */}
      <section aria-label="Office and hours" className="mx-auto max-w-7xl px-6 pb-14 sm:pb-20">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-center rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8 lg:col-span-7">
            <p className="text-sm font-semibold text-pine-800">
              Visit us
            </p>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-pine-700">
              Office address: [PLACEHOLDER: needs owner input]
              <br />
              Business hours: [PLACEHOLDER: needs owner input]
            </p>
          </div>
          <div className="lg:col-span-5">
            <ShowcaseImage
              src="/images/real-freelancing.webp"
              alt="Sunlit Zecsis workspace desk with laptop, keyboard, and greenery"
              aspectClass="aspect-[16/9]"
              className="h-full"
              imgClassName="h-full"
            />
          </div>
        </div>
      </section>

      {/* Full FAQ — 6 questions in 12-col split */}
      <section aria-label="Frequently asked questions" className="mx-auto max-w-7xl px-6 pb-14 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurFade>
              <SectionHeading
                number="02"
                title="Questions, answered."
                tone="cream"
                compact
              />
            </BlurFade>
          </div>
          <div className="lg:col-span-8">
            <Faq items={FAQ_ALL} />
          </div>
        </div>
      </section>

      <UrgencyStrip />
    </>
  )
}
