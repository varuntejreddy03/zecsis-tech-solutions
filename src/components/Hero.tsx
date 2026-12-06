import { motion } from "motion/react"
import { MessageCircle, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, SERVICES, TAGLINE, whatsappUrl } from "../lib/site"
import { useLoaderReady } from "../lib/use-loader-ready"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"

// Module scope so the array identity is stable — WordRotate's interval
// effect depends on it, and a fresh array per render would reset it.
const ROTATING_WORDS = [...SERVICES]
import { HeroBeam } from "./HeroBeam"
import { Spotlight } from "./ui/spotlight"
import { TextGenerateEffect } from "./ui/text-generate-effect"
import { WordRotate } from "./ui/word-rotate"

/**
 * Hero — oversized Fraunces headline with a gold italic accent word,
 * subcopy, two CTAs (call + WhatsApp) and a trust line.
 *
 * W3 motion layer (copy untouched):
 * - Headline reveals word by word (Aceternity TextGenerateEffect) once
 *   the loader hands off (`useLoaderReady`); the gold italic service
 *   word rotates through all five services (Magic UI WordRotate) in a
 *   stable-width wrapper, so the H1 never reflows.
 * - One-time gold spotlight glow, low opacity, behind the headline.
 * - `#hero-beam` keeps its id + min-height; HeroBeam renders the
 *   Animated Beam network inside it.
 *
 * No stats, clients, testimonials or prices are claimed anywhere here —
 * none were supplied.
 */
export function Hero() {
  const ready = useLoaderReady()
  const reduced = usePrefersReducedMotion()
  // Reduced motion: entrance fades render instantly (no delay, no duration).
  const fade = (delay: number) => ({
    duration: reduced ? 0 : 0.5,
    delay: reduced ? 0 : delay,
    ease: "easeOut" as const,
  })

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative mx-auto max-w-6xl overflow-hidden px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24"
    >
      {/* One-time spotlight glow — gold, low opacity, pointer-events none. */}
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#c89b3c" />

      <div className="relative z-10">
        <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
          {TAGLINE}
        </p>
        <h1 className="mt-4 max-w-3xl text-[2.75rem] leading-[0.95] font-semibold text-pine-900 sm:text-7xl">
          <TextGenerateEffect
            words="We keep your"
            start={ready}
            delay={0.05}
            staggerDelay={0.09}
            duration={0.45}
          />{" "}
          <WordRotate
            words={ROTATING_WORDS}
            duration={2600}
            start={ready}
            className="font-display text-gold-500 italic"
          />{" "}
          <TextGenerateEffect
            words="running smoothly."
            start={ready}
            delay={0.35}
            staggerDelay={0.09}
            duration={0.45}
          />
        </h1>
        <motion.p
          className="mt-6 max-w-xl text-lg text-pine-700"
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={fade(0.55)}
        >
          IT support &amp; AMC, networking, web design and cybersecurity — one
          point of contact for all your IT, so nothing falls between vendors.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={fade(0.7)}
        >
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-pine-800 px-6 py-3 text-base font-semibold text-cream-100 hover:bg-pine-700"
          >
            <Phone className="size-5" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-pine-800 bg-transparent px-6 py-3 text-base font-semibold text-pine-800 hover:bg-cream-200"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            WhatsApp us
          </a>
        </motion.div>

        <motion.p
          className="mt-6 text-sm text-pine-600"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.85 }}
        >
          One team for support, networks, websites and security — talk to an
          engineer, not a sales queue.
        </motion.p>
      </div>

      {/*
       * Animated Beam network visual (W3). Keeps id="hero-beam" and the
       * min-height so the layout does not shift when the visual mounts.
       */}
      <div
        id="hero-beam"
        aria-label="Network visual — our five services connected to one team"
        className="relative mt-12 min-h-[260px] overflow-hidden rounded-2xl border border-dashed border-gold-500/60 bg-pine-800/5 sm:min-h-[320px]"
      >
        <HeroBeam />
      </div>
    </section>
  )
}
