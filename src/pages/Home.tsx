import { useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { ArrowRight, Phone } from "lucide-react"
import { Marquee } from "../components/Marquee"
import { CtaBand } from "../components/CtaBand"
import { Faq } from "../components/Faq"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { ServicesShowcase } from "../components/ServicesShowcase"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import {
  FAQ_HOME,
  LOCAL_BUSINESS_JSON_LD,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../lib/site"
import { BlurFade } from "../components/ui/blur-fade"

const HEADLINE_WORDS = ["Your", "IT,", "looked", "after.", "So", "your", "business", "just"]

const PROCESS_STEPS = [
  { name: "Assess", text: "We look at what you have now and find what is actually causing problems." },
  { name: "Plan", text: "A clear plan in plain English: what needs doing, in what order." },
  { name: "Deploy", text: "Set up with as little disruption as possible, checked the way you actually use it." },
  { name: "Support", text: "We stay on call after the work is done. One number for help." },
]

function HeroHeadline({ reduced }: { reduced: boolean }) {
  if (reduced) {
    return (
      <h1 className="max-w-3xl font-display text-[44px] leading-[0.95] font-normal tracking-[-0.03em] text-balance text-cream-100 sm:text-6xl lg:text-7xl">
        Your IT, looked after. So your business just{" "}
        <em className="font-semibold text-gold-400 italic">works.</em>
      </h1>
    )
  }
  return (
    <h1
      aria-label="Your IT, looked after. So your business just works."
      className="max-w-3xl font-display text-[44px] leading-[0.95] font-normal tracking-[-0.03em] text-balance text-cream-100 sm:text-6xl lg:text-7xl"
    >
      {HEADLINE_WORDS.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          className={i >= 5 ? "inline-block font-semibold" : "inline-block"}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.07, duration: 0.45, ease: "easeOut" }}
        >
          {word}
          {"\u00A0"}
        </motion.span>
      ))}
      <motion.em
        aria-hidden="true"
        className="inline-block font-semibold text-gold-400 italic"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 + HEADLINE_WORDS.length * 0.07, duration: 0.45, ease: "easeOut" }}
      >
        works.
      </motion.em>
    </h1>
  )
}

export default function Home() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    document.title =
      "Zecsis Tech Solutions | IT Support, Networking, Web Design & Cybersecurity"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "Zecsis Tech Solutions, your trusted IT partner. IT support & AMC, networking & servers, web design, cybersecurity and freelancing for small businesses.",
      )
    }
  }, [])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
      />

      {/* Dark pine architectural zone: Hero + Marquee + 5/7 Editorial Split + 4-step strip */}
      <div className="bg-pine-900">
        <section aria-label="Introduction" className="relative overflow-hidden">
          <NetworkCanvas
            variant="home"
            className="absolute inset-0 h-full w-full"
          />
          <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 sm:pt-40 sm:pb-28">
            <HeroHeadline reduced={reduced} />
            <p className="mt-6 max-w-xl text-lg text-pine-100">
              IT support, networks, websites and security from one small team
              that answers the phone. So you can get on with the work that
              actually earns money.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={PHONE_TEL}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-gold-500 py-1.5 pr-6 pl-2 text-base font-semibold tabular-nums text-pine-950 transition-colors hover:bg-gold-400 sm:w-auto"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-pine-950 text-gold-400 transition-transform duration-200 group-hover:scale-105">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                Call {PHONE_DISPLAY}
              </a>
              <Link
                to="/services"
                className="inline-flex min-h-11 items-center justify-center gap-2 px-2 py-3 text-base font-semibold text-cream-100 underline underline-offset-4 hover:text-gold-400"
              >
                See what we do
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <Marquee />

        {/* Asymmetric 5/7 editorial statement + 4-column process strip */}
        <section aria-label="How we work" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
          <BlurFade>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-balance text-cream-100 sm:text-4xl">
                  One team for{" "}
                  <span className="font-semibold text-gold-400">
                    everything your office runs on.
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-prose text-lg text-pine-100">
                  Computers, Wi-Fi, servers, websites and security all depend
                  on each other. When one team looks after the whole setup,
                  nothing falls between vendors and one phone call sorts it.
                </p>
                <p className="mt-5">
                  <Link
                    to="/process"
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-gold-400 hover:underline hover:underline-offset-4"
                  >
                    How working together actually works
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </p>
              </div>
            </div>
          </BlurFade>

          <ol className="mt-14 grid gap-8 border-t border-gold-500/25 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.name}>
                <BlurFade delay={i * 0.06}>
                  <span
                    className="font-display block text-3xl font-semibold tabular-nums text-gold-400"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-cream-100">
                    {step.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pine-100">
                    {step.text}
                  </p>
                </BlurFade>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Interactive Services explorer — 5/7 desktop switcher, accordion on mobile */}
      <section aria-label="Services overview" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <BlurFade>
          <SectionHeading
            number="01"
            title="Five services. One team."
            tone="cream"
          />
        </BlurFade>
        <div className="mt-12">
          <ServicesShowcase />
        </div>
      </section>

      {/* FAQ teaser — 12-col split */}
      <section aria-label="Frequently asked questions" className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurFade>
              <SectionHeading
                number="02"
                title="Questions, answered."
                tone="cream"
                compact
              />
              <p className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-pine-800 hover:underline hover:underline-offset-4"
                >
                  See all questions on the Contact page
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </p>
            </BlurFade>
          </div>
          <div className="lg:col-span-8">
            <Faq items={FAQ_HOME} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
