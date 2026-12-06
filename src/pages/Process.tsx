import { useEffect } from "react"
import { Link } from "react-router-dom"
import { Phone } from "lucide-react"
import { CtaBand } from "../components/CtaBand"
import { Faq } from "../components/Faq"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { ProcessChapters } from "../components/ProcessChapters"
import { SectionHeading } from "../components/SectionHeading"
import { BlurFade } from "../components/ui/blur-fade"
import { FAQ_PROCESS, PHONE_DISPLAY, PHONE_TEL } from "../lib/site"

/*
 * How we work `/process` — the 4 steps (Assess → Plan → Deploy →
 * Support) via <ProcessChapters>, each with what you get + what it
 * costs you in time. "What happens when you call" (first response,
 * plain steps) · urgency strip ("Systems down? Call…") · FAQ about
 * working together · CTA.
 * PROPOSED COPY — owner to confirm. No timelines, prices or
 * guarantees are claimed — none were supplied.
 */

const STEPS = [
  {
    title: "Assess",
    description:
      "We look at what you have now: your computers, network, website and security, and find what is actually causing problems.",
    whatYouGet:
      "A clear picture of what's wrong and what's fine, explained in plain English.",
    timeCost:
      "A short call to start; the checking is done by us, not you.",
  },
  {
    title: "Plan",
    description:
      "You get a clear plan in plain English: what needs doing, in what order, and what it involves. No jargon, no surprises.",
    whatYouGet:
      "A plan you can actually decide on: what happens, in what order, and what it involves.",
    timeCost:
      "One conversation to agree the plan. No long meetings, no thick documents.",
  },
  {
    title: "Deploy",
    description:
      "We set everything up with as little disruption as possible, and check it works the way your business actually uses it.",
    whatYouGet:
      "Everything set up and checked against how your team really works, not just switched on.",
    timeCost:
      "We work around your day; if anything needs downtime, we agree when with you first.",
  },
  {
    title: "Support",
    description:
      "We stay on call after the work is done. One number for help, fixes and the small questions that come up later.",
    whatYouGet:
      "One number to call, and people who already know your setup when you ring.",
    timeCost:
      "Nothing. Support is a call away whenever you need it.",
  },
]

const WHEN_YOU_CALL = [
  {
    title: "You call or message",
    text: "Tell us what you need: a problem to fix, a network to set up, a website, or ongoing support.",
  },
  {
    title: "We talk it through",
    text: "A real engineer listens, asks what matters, and tells you plainly what the next step is.",
  },
  {
    title: "We agree a plan",
    text: "Before any work starts, you know what will happen and what it involves. No surprises.",
  },
]

export function UrgencyStrip() {
  return (
    <section aria-label="Urgent help" className="bg-pine-800">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-2xl font-semibold text-balance text-cream-100 sm:text-3xl">
          Systems down?{" "}
          <span className="tabular-nums text-cream-200">Call {PHONE_DISPLAY}.</span>
        </p>
        <a
          href={PHONE_TEL}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-base font-semibold tabular-nums text-pine-950 hover:bg-gold-400"
        >
          <Phone className="size-5" aria-hidden="true" />
          Call now
        </a>
      </div>
    </section>
  )
}

export default function Process() {
  useEffect(() => {
    document.title = "How we work | Zecsis Tech Solutions"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "How working with Zecsis works: Assess, Plan, Deploy, Support. A clear plan in plain English before any work starts.",
      )
    }
  }, [])

  return (
    <>
      {/* Hero — deep pine with breadcrumb and 4-node network */}
      <section aria-label="How we work" className="relative overflow-hidden bg-pine-900">
        <NetworkCanvas
          variant="process"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-14 sm:pt-36 sm:pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-pine-200">
            <Link to="/" className="hover:text-cream-100 hover:underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2 text-pine-400">/</span>
            <span className="text-cream-100">How we work</span>
          </nav>
          <h1 className="mt-5 max-w-3xl font-display text-[38px] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-5xl lg:text-[56px]">
            Simple, <em className="text-gold-400 italic">start</em> to finish.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pine-100 sm:text-lg">
            Four steps, agreed with you before any work starts. So you
            always know what happens next.
          </p>
        </div>
      </section>

      {/* The 4 chapters */}
      <section aria-label="The four steps" className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <BlurFade>
          <SectionHeading
            number="01"
            title="Assess. Plan. Deploy. Support."
            tone="cream"
          />
        </BlurFade>
        <div className="mt-8 sm:mt-10">
          <ProcessChapters steps={STEPS} />
        </div>
      </section>

      {/* What happens when you call */}
      <section aria-label="What happens when you call" className="border-y border-gold-500/40 bg-cream-50">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
          <BlurFade>
            <SectionHeading
              number="02"
              title="What happens when you call."
              tone="cream"
            />
          </BlurFade>
          <div className="site-grid mt-8 sm:mt-10">
            <div className="section-main">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="max-w-prose text-base leading-relaxed text-pine-700 sm:text-lg">
                    No forms to fill in first, no sales script. Just a
                    conversation with a real engineer.
                  </p>
                  <ol className="mt-8 grid gap-6 sm:grid-cols-3">
                    {WHEN_YOU_CALL.map((step, i) => (
                      <li key={step.title} className="border-t border-gold-500/40 pt-5">
                        <BlurFade delay={i * 0.06}>
                          <span className="font-display block text-2xl font-semibold tabular-nums text-gold-500 sm:text-3xl" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className="mt-2.5 text-lg font-semibold">{step.title}</h3>
                          <p className="mt-1.5 text-sm text-pine-700">{step.text}</p>
                        </BlurFade>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-cream-300">
                    <img
                      src="/images/hero-hub.webp"
                      alt="Matte emerald and brushed gold Zecsis network hub sculpture"
                      width={1100}
                      height={619}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <UrgencyStrip />

      {/* FAQ about working together */}
      <section aria-label="Questions about working together" className="mx-auto max-w-7xl px-6 pt-14 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurFade>
              <SectionHeading
                number="03"
                title="Working together, answered."
                tone="cream"
                compact
              />
            </BlurFade>
          </div>
          <div className="lg:col-span-8">
            <Faq items={FAQ_PROCESS} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
