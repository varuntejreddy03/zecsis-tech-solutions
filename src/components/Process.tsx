import { useRef, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react"
import { BlurFade } from "./ui/blur-fade"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"

/**
 * Process — 4 steps: Assess → Plan → Deploy → Support.
 *
 * W3 scroll choreography (Motion only — no GSAP): a `useScroll` progress
 * value across the section drives a gold progress bar and highlights
 * the step the reader has reached (border + number + heading turn gold/
 * deep, the rest stay muted). Steps still reveal with BlurFade.
 * Under prefers-reduced-motion there is no progress bar and no active
 * step — all four cards render identically, fully visible.
 *
 * PROPOSED COPY — owner to confirm. No timelines, prices or guarantees
 * are claimed — none were supplied.
 */
const STEPS = [
  {
    name: "Assess",
    text: "We look at what you have now — your computers, network, website and security — and find what is actually causing problems.",
  },
  {
    name: "Plan",
    text: "You get a clear plan in plain English: what needs doing, in what order, and what it involves. No jargon, no surprises.",
  },
  {
    name: "Deploy",
    text: "We set everything up with as little disruption as possible, and check it works the way your business actually uses it.",
  },
  {
    name: "Support",
    text: "We stay on call after the work is done — one number for help, fixes and the small questions that come up later.",
  },
]

export function Process() {
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.55"],
  })
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduced) return
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))))
  })

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="Our process"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <BlurFade>
        <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
          How we work
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Simple, start to finish.
        </h2>
      </BlurFade>

      {/* Scroll progress — hidden under reduced motion. */}
      {!reduced && (
        <div
          aria-hidden="true"
          className="mt-8 h-1 overflow-hidden rounded-full bg-cream-200"
        >
          <motion.div
            className="h-full origin-left rounded-full bg-gold-500"
            style={{ scaleX: progress }}
          />
        </div>
      )}

      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => {
          const isActive = !reduced && i === active
          const isPast = !reduced && i < active
          return (
            <li
              key={step.name}
              className={cn(
                "h-full rounded-xl border bg-cream-50 p-6 transition-colors duration-300",
                isActive
                  ? "border-gold-500 shadow-[0_8px_30px_-12px_rgba(14,59,46,0.35)]"
                  : "border-cream-300",
                isPast && "border-pine-300",
              )}
            >
              {/* BlurFade sits inside the <li> (an <ol> may only hold <li>). */}
              <BlurFade delay={i * 0.06}>
                <span
                  className={cn(
                    "font-display block text-4xl font-semibold transition-colors duration-300",
                    isActive ? "text-pine-800" : "text-gold-500",
                  )}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{step.name}</h3>
                <p className="mt-2 text-pine-700">{step.text}</p>
              </BlurFade>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
