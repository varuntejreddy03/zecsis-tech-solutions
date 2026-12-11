import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowRight, Phone } from "lucide-react"
import { Marquee } from "../components/Marquee"
import { CtaBand } from "../components/CtaBand"
import { Faq } from "../components/Faq"
import { HomeBento } from "../components/HomeBento"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { ServicesShowcase } from "../components/ServicesShowcase"
import { useLoaderReady } from "../lib/use-loader-ready"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import {
  FAQ_HOME,
  LOCAL_BUSINESS_JSON_LD,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../lib/site"
import { BlurFade } from "../components/ui/blur-fade"

const HEADLINE_WORDS = ["Your", "IT,", "looked", "after.", "So", "your", "business", "just"]
const APPLE_EASE = [0.22, 1, 0.36, 1] as const

const PROCESS_STEPS = [
  { name: "Assess", text: "We look at what you have now and find what is actually causing problems." },
  { name: "Plan", text: "A clear plan in plain English: what needs doing, in what order." },
  { name: "Deploy", text: "Set up with as little disruption as possible, checked the way you actually use it." },
  { name: "Support", text: "We stay on call after the work is done. One number for help." },
]

function HeroHeadline({
  reduced,
  ready,
}: {
  reduced: boolean
  ready: boolean
}) {
  if (reduced) {
    return (
      <h1 className="max-w-2xl font-display text-[38px] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-[50px] lg:text-[58px]">
        Your IT, looked after. So your business just{" "}
        <span className="text-gold-400">works.</span>
      </h1>
    )
  }
  return (
    <h1
      aria-label="Your IT, looked after. So your business just works."
      className="max-w-2xl font-display text-[38px] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-[50px] lg:text-[58px]"
    >
      {HEADLINE_WORDS.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block font-semibold"
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={
            ready
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 20, filter: "blur(8px)" }
          }
          transition={{
            delay: 0.05 + i * 0.055,
            duration: 0.58,
            ease: APPLE_EASE,
          }}
        >
          {word}
          {"\u00A0"}
        </motion.span>
      ))}
      <motion.span
        aria-hidden="true"
        className="relative inline-block"
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        animate={
          ready
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 20, filter: "blur(8px)" }
        }
        transition={{
          delay: 0.05 + HEADLINE_WORDS.length * 0.055,
          duration: 0.62,
          ease: APPLE_EASE,
        }}
      >
        <span className="font-semibold text-gold-400">works.</span>
        <motion.span
          className="absolute inset-x-0 -bottom-1 h-[3px] origin-left rounded-full bg-gold-400/85"
          initial={{ scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            delay: 0.12 + HEADLINE_WORDS.length * 0.055 + 0.25,
            duration: 0.55,
            ease: APPLE_EASE,
          }}
        />
      </motion.span>
    </h1>
  )
}

export default function Home() {
  const reduced = usePrefersReducedMotion()
  const ready = useLoaderReady()
  const heroRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, 44])

  useEffect(() => {
    document.title =
      "Zecsis Tech Solutions | IT Support, Networking, Web Design & Cybersecurity"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "Zecsis Tech Solutions, your trusted IT partner. IT support & AMC, networking & servers, web design and cybersecurity for small businesses.",
      )
    }
  }, [])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
      />

      {/* Dark pine hero + Marquee */}
      <div className="bg-pine-900">
        <section
          ref={heroRef}
          aria-label="Introduction"
          className="relative overflow-hidden"
        >
          <motion.div
            style={reduced ? undefined : { y: canvasY }}
            className="absolute inset-0 h-full w-full"
          >
            <NetworkCanvas
              variant="home"
              className="absolute inset-0 h-full w-full"
            />
          </motion.div>
          <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16 sm:pt-36 sm:pb-24">
            {/* Brand plate: full logo, big and highlighted at the top */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={
                ready
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 18, scale: 0.98 }
              }
              transition={{ delay: 0.1, duration: 0.62, ease: APPLE_EASE }}
              className="mb-10 inline-block rounded-3xl bg-cream-50 px-6 py-5 shadow-xl ring-1 ring-gold-500/50 sm:px-8"
            >
              <img
                src="/wordmark.png"
                alt="Zecsis Tech Solutions"
                width={800}
                height={307}
                className="w-[min(76vw,430px)]"
              />
              <p className="mt-2 text-center text-sm font-semibold tracking-wide text-pine-800 italic">
                Your Trusted IT Partner
              </p>
            </motion.div>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <HeroHeadline reduced={reduced} ready={ready} />
                <motion.p
                  initial={reduced ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={
                    ready
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 16, filter: "blur(6px)" }
                  }
                  transition={{ delay: 0.5, duration: 0.58, ease: APPLE_EASE }}
                  className="mt-5 max-w-lg text-base leading-relaxed text-pine-100 sm:text-lg"
                >
                  IT support, networks, websites and security from one small
                  team that answers the phone. So you can get on with the work
                  that actually earns money.
                </motion.p>
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ delay: 0.62, duration: 0.55, ease: APPLE_EASE }}
                  className="mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:items-center"
                >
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
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-cream-100/12 py-1.5 pr-6 pl-2 text-base font-semibold text-cream-100 ring-1 ring-cream-100/30 backdrop-blur-sm transition-colors hover:bg-cream-100/20 sm:w-auto"
                  >
                    <span className="flex size-8 items-center justify-center rounded-full bg-cream-100/20 text-cream-100 transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                    See what we do
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 22, scale: 0.97 }}
                animate={
                  ready
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 22, scale: 0.97 }
                }
                transition={{ delay: 0.35, duration: 0.68, ease: APPLE_EASE }}
                className="lg:col-span-5"
              >
                <div className="group overflow-hidden rounded-3xl bg-pine-950/75 p-2.5 shadow-xl ring-1 ring-gold-500/35 backdrop-blur-sm">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src="/images/real-office-it.webp"
                      alt="Sunlit small-business workspace powered by Zecsis IT support and networking"
                      width={1200}
                      height={675}
                      className={
                        reduced
                          ? "aspect-[4/3] w-full object-cover"
                          : "aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 pt-3 pb-1.5 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-cream-100">
                      {!reduced && (
                        <motion.span
                          className="size-2 rounded-full bg-emerald-400"
                          animate={{ opacity: [0.45, 1, 0.45] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}
                      Four services, one team
                    </span>
                    <span className="font-medium text-gold-400">
                      Your Trusted IT Partner
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Marquee />
      </div>

      {/* Section 01 — Apple-style Bento showcase on cream */}
      <section aria-label="Built to just work" className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <BlurFade>
          <SectionHeading
            number="01"
            title="Built to just work."
            tone="cream"
          />
        </BlurFade>
        <div className="mt-8 sm:mt-10">
          <HomeBento />
        </div>
      </section>

      {/* Section 02 — Interactive Services explorer with live diagram switching */}
      <section aria-label="Services overview" className="mx-auto max-w-7xl px-6 pb-14 sm:pb-20">
        <BlurFade>
          <SectionHeading
            number="02"
            title="Four services. One team."
            tone="cream"
          />
        </BlurFade>
        <div className="mt-8 sm:mt-10">
          <ServicesShowcase />
        </div>
      </section>

      {/* Dark pine editorial split + 4-step process row */}
      <section aria-label="How we work" className="bg-pine-900">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
          <BlurFade>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl leading-[1.08] font-normal tracking-[-0.025em] text-balance text-cream-100 sm:text-4xl">
                  Simple,{" "}
                  <span className="font-semibold text-gold-400">
                    start to finish.
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-prose text-base leading-relaxed text-pine-100 sm:text-lg">
                  Four steps, agreed with you before any work starts. So you
                  always know what happens next, without jargon or surprises.
                </p>
                <div className="mt-6">
                  <Link
                    to="/process"
                    className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold text-cream-100 ring-1 ring-gold-500/45 transition-colors hover:bg-pine-700"
                  >
                    <span className="flex size-7 items-center justify-center rounded-full bg-gold-500 text-pine-950 transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                    How working together works
                  </Link>
                </div>
              </div>
            </div>
          </BlurFade>

          <ol className="mt-12 grid gap-8 border-t border-gold-500/25 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.name}>
                <BlurFade delay={i * 0.07}>
                  <span
                    className="font-display block text-2xl font-semibold tabular-nums text-gold-400 sm:text-3xl"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-cream-100">
                    {step.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-pine-100">
                    {step.text}
                  </p>
                </BlurFade>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 03 — FAQ teaser with pill button */}
      <section aria-label="Frequently asked questions" className="mx-auto max-w-7xl px-6 pt-14 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurFade>
              <SectionHeading
                number="03"
                title="Questions, answered."
                tone="cream"
                compact
              />
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold text-cream-100 transition-colors hover:bg-pine-700"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-cream-100 text-pine-900 transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  See all questions
                </Link>
              </div>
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
