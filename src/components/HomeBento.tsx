import { motion } from "motion/react"
import { ArrowRight, Check, CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { SERVICE_THEMES } from "../lib/service-themes"
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, SERVICE_DETAILS, whatsappUrl } from "../lib/site"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"
import { ShowcaseImage } from "./ShowcaseImage"
import { BlurFade } from "./ui/blur-fade"

const PLAN_STEPS = [
  "Look at what you have now",
  "Agree a clear order of work",
  "Set up with low disruption",
]

const CHECKED_ITEMS = ["Computers", "Wi-Fi", "Backups", "Security"]

/**
 * HomeBento — Apple-inspired asymmetric 7+5 / 5+7 visual showcase on cream
 * and deep pine surfaces. Pairs real animated studio photography with
 * colorful service cues and pill buttons.
 */
export function HomeBento() {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Card 1 (7 cols, dark pine): One number for your whole office */}
      <BlurFade className="lg:col-span-7" delay={0.02}>
        <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-pine-900 p-6 text-cream-100 shadow-sm ring-1 ring-gold-500/30 sm:p-8">
          <div>
            <ShowcaseImage
              src="/images/real-servers.webp"
              alt="Clean enterprise server rack and braided network cabling"
              tone="pine"
              aspectClass="aspect-[16/9]"
            />

            <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-cream-100 sm:text-2xl">
              One number for your whole office.
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-pine-100">
              Computers, Wi-Fi, servers, websites and security all run together.
              When one team looks after the lot, nothing falls between vendors.
            </p>

            <div
              aria-hidden="true"
              className="mt-5 rounded-2xl bg-pine-950/60 p-4 ring-1 ring-gold-500/20"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full border border-gold-400/70 bg-pine-900 font-display text-xs font-semibold text-gold-400">
                    Z
                  </span>
                  <span className="text-xs font-semibold text-cream-100">
                    One Zecsis team
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-pine-800 px-2.5 py-1 text-xs font-medium text-gold-300 ring-1 ring-gold-500/30">
                  {!reduced && (
                    <motion.span
                      className="size-1.5 rounded-full bg-emerald-400"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  Single point of contact
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {SERVICE_DETAILS.map((s) => {
                  const theme = SERVICE_THEMES[s.name]
                  return (
                    <span
                      key={s.anchor}
                      className="inline-flex items-center gap-1.5 rounded-full bg-pine-800/85 px-3 py-1 text-xs font-medium text-cream-100 ring-1 ring-pine-600/50"
                    >
                      <span className={cn("size-1.5 rounded-full", theme.accentDotClass)} />
                      {s.name}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/services"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-gold-500 py-1.5 pr-5 pl-2 text-sm font-semibold text-pine-950 transition-colors hover:bg-gold-400"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-pine-950 text-gold-400 transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              Explore all five services
            </Link>
          </div>
        </article>
      </BlurFade>

      {/* Card 2 (5 cols, cream-50): Plain English before work starts */}
      <BlurFade className="lg:col-span-5" delay={0.08}>
        <article className="flex h-full flex-col justify-between rounded-3xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8">
          <div>
            <ShowcaseImage
              src="/images/real-webdesign.webp"
              alt="Web design studio desk with geometric interface layouts in daylight"
              aspectClass="aspect-[16/10]"
            />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-pine-900 sm:text-2xl">
              Plain English, before work starts.
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-pine-700">
              You know what needs doing, in what order, and what it involves
              before anything begins.
            </p>

            <ol className="mt-5 space-y-2">
              {PLAN_STEPS.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-center gap-3 rounded-xl bg-cream-100/80 px-3.5 py-2.5 ring-1 ring-cream-300/80"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-pine-800 font-display text-xs font-semibold tabular-nums text-cream-100">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-medium text-pine-900">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6">
            <Link
              to="/process"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold text-cream-100 transition-colors hover:bg-pine-700"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-cream-100 text-pine-900 transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              See how we work
            </Link>
          </div>
        </article>
      </BlurFade>

      {/* Card 3 (5 cols, cream-50): Ongoing care & daily checks */}
      <BlurFade className="lg:col-span-5" delay={0.1}>
        <article className="flex h-full flex-col justify-between rounded-3xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8">
          <div>
            <ShowcaseImage
              src="/images/real-security.webp"
              alt="Hardware firewall appliance and brushed steel security key on stone desk"
              aspectClass="aspect-[16/10]"
            />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-pine-900 sm:text-2xl">
              Looked after before things break.
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-pine-700">
              Annual maintenance contracts keep your office systems checked so
              small issues stay small.
            </p>

            <div className="mt-5 rounded-2xl bg-cream-100/80 p-4 ring-1 ring-cream-300">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-pine-700">
                  System status (example)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900 px-2.5 py-1 text-xs font-semibold text-emerald-50">
                  <CheckCircle2 className="size-3.5 text-emerald-300" aria-hidden="true" />
                  All systems normal
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {CHECKED_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg bg-cream-50 px-3 py-1.5 text-xs font-medium text-pine-800 ring-1 ring-cream-300/70"
                  >
                    <Check className="size-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/services#it-support-amc"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold text-cream-100 transition-colors hover:bg-pine-700"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-cream-100 text-pine-900 transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              IT Support &amp; AMC
            </Link>
          </div>
        </article>
      </BlurFade>

      {/* Card 4 (7 cols, cream-50): Direct to a real engineer */}
      <BlurFade className="lg:col-span-7" delay={0.14}>
        <article className="flex h-full flex-col justify-between rounded-3xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8">
          <div>
            <ShowcaseImage
              src="/images/real-freelancing.webp"
              alt="Sunlit independent engineer studio desk with laptop and mechanical keyboard"
              aspectClass="aspect-[16/9]"
            />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-pine-900 sm:text-2xl">
              Talk to the people doing the work.
            </h3>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-pine-700">
              No call centre queue and no sales script. Reach us directly by
              phone, WhatsApp or email, and speak with an engineer who knows
              your setup.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-cream-100/80 p-4 ring-1 ring-cream-300">
                <p className="text-xs font-semibold text-pine-800">
                  Real engineer on the line
                </p>
                <p className="mt-1 text-sm text-pine-700">
                  You explain the problem once to the person who fixes it.
                </p>
              </div>
              <div className="rounded-2xl bg-cream-100/80 p-4 ring-1 ring-cream-300">
                <p className="text-xs font-semibold text-pine-800">
                  Clear next step first
                </p>
                <p className="mt-1 text-sm text-pine-700">
                  We agree what needs doing before any work starts.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={PHONE_TEL}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold tabular-nums text-cream-100 transition-colors hover:bg-pine-700"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-cream-100 text-pine-900 transition-transform duration-200 group-hover:scale-105">
                <Phone className="size-3.5" aria-hidden="true" />
              </span>
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-cream-100 py-1.5 pr-5 pl-2 text-sm font-semibold text-pine-900 ring-1 ring-pine-900/15 transition-colors hover:bg-cream-200"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-teal-700 text-white transition-transform duration-200 group-hover:scale-105">
                <MessageCircle className="size-3.5" aria-hidden="true" />
              </span>
              WhatsApp us
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-cream-100 py-1.5 pr-5 pl-2 text-sm font-semibold text-pine-900 ring-1 ring-pine-900/15 transition-colors hover:bg-cream-200"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-amber-600 text-white transition-transform duration-200 group-hover:scale-105">
                <Mail className="size-3.5" aria-hidden="true" />
              </span>
              {EMAIL}
            </a>
          </div>
        </article>
      </BlurFade>
    </div>
  )
}
