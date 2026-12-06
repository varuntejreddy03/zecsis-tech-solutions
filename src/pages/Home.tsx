import { useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Marquee } from "../components/Marquee"
import { CtaBand } from "../components/CtaBand"
import { Faq } from "../components/Faq"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import {
  FAQ_HOME,
  LOCAL_BUSINESS_JSON_LD,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICE_DETAILS,
} from "../lib/site"
import { BlurFade } from "../components/ui/blur-fade"

/*
 * Home `/` — full-bleed pine hero with the live network behind a
 * cream Fraunces headline. ONE gold italic accent word ("works"),
 * word-by-word reveal, NO rotating service word — the headline settles.
 * Trust strip (marquee of the 5 services) · services overview as 5
 * ROWS (not cards) · process teaser · FAQ teaser · CTA band.
 * The three differentiators live on About, expanded — they are not
 * repeated here. PROPOSED COPY — owner to confirm. No testimonials,
 * clients, stats, prices or guarantees are claimed — none were
 * supplied.
 */

const HEADLINE_WORDS = ["Your", "IT,", "looked", "after.", "So", "your", "business", "just"]
// The final word, "works.", is rendered separately as the gold accent.

const PROCESS_STEPS = [
  { name: "Assess", text: "We look at what you have now and find what is actually causing problems." },
  { name: "Plan", text: "A clear plan in plain English: what needs doing, in what order." },
  { name: "Deploy", text: "Set up with as little disruption as possible, checked the way you actually use it." },
  { name: "Support", text: "We stay on call after the work is done. One number for help." },
]

function HeroHeadline({ reduced }: { reduced: boolean }) {
  if (reduced) {
    return (
      <h1 className="max-w-3xl font-display text-[44px] leading-[0.95] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-6xl lg:text-7xl">
        Your IT, looked after. So your business just{" "}
        <em className="text-gold-400 italic">works.</em>
      </h1>
    )
  }
  return (
    <h1
      aria-label="Your IT, looked after. So your business just works."
      className="max-w-3xl font-display text-[44px] leading-[0.95] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-6xl lg:text-7xl"
    >
      {HEADLINE_WORDS.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block"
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
        className="inline-block text-gold-400 italic"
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

      {/* Hero — full-bleed pine, live network as the background */}
      <section aria-label="Introduction" className="relative overflow-hidden bg-pine-800">
        <NetworkCanvas
          variant="home"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-20 sm:pt-32 sm:pb-28">
          <div className="mt-6">
            <HeroHeadline reduced={reduced} />
          </div>
          <p className="mt-6 max-w-xl text-lg text-pine-100">
            IT support, networks, websites and security from one small team
            that answers the phone. So you can get on with the work that
            actually earns money.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={PHONE_TEL}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-base font-semibold tabular-nums text-pine-950 hover:bg-gold-400 sm:w-auto"
            >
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

      {/* Trust strip — marquee of the 5 services */}
      <Marquee />

      {/* Services overview — 5 rows aligned under the 10-col main axis */}
      <section aria-label="Services overview" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <BlurFade>
          <SectionHeading
            number="01"
            title="Five services. One team."
            tone="cream"
          />
        </BlurFade>
        <div className="site-grid mt-10">
          <div className="section-main">
            <ul className="border-t border-gold-500/40">
              {SERVICE_DETAILS.map((service, i) => (
                <li key={service.anchor} className="border-b border-gold-500/40">
                  <Link
                    to={`/services#${service.anchor}`}
                    className="group flex min-h-11 flex-col gap-1 py-5 sm:flex-row sm:items-center sm:gap-8"
                  >
                    <span className="w-10 shrink-0 font-display text-xl tabular-nums text-gold-600" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-2xl font-semibold text-pine-900 group-hover:underline group-hover:underline-offset-4 sm:text-3xl">
                        {service.name}
                      </span>
                      <span className="mt-1 block text-pine-700">{service.outcome}.</span>
                    </span>
                    <ArrowRight
                      className="size-5 shrink-0 text-pine-600 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process teaser — 4 steps aligned to the 10-col main axis */}
      <section aria-label="How we work" className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24">
        <BlurFade>
          <SectionHeading
            number="02"
            title="Simple, start to finish."
            tone="cream"
          />
        </BlurFade>
        <div className="site-grid mt-10">
          <div className="section-main">
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, i) => (
                <li key={step.name} className="border-t border-gold-500/40 pt-4">
                  <BlurFade delay={i * 0.06}>
                    <span className="font-display block text-4xl font-semibold tabular-nums text-gold-500" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold">{step.name}</h3>
                    <p className="mt-2 text-pine-700">{step.text}</p>
                  </BlurFade>
                </li>
              ))}
            </ol>
            <p className="mt-8">
              <Link
                to="/process"
                className="inline-flex min-h-11 items-center gap-1 font-semibold text-pine-800 hover:underline hover:underline-offset-4"
              >
                How working together actually works
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ teaser — 12-col split so desktop has zero empty right band */}
      <section aria-label="Frequently asked questions" className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurFade>
              <SectionHeading
                number="03"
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
