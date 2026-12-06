import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"

/**
 * W3 — ProcessChapters: the four process chapters (redesign §4).
 * The one place GSAP earns its weight: on desktop (≥1024px) the
 * section pins and scrubs through the chapters — each chapter fades
 * in as the previous fades out, while the node path across the top
 * lights step by step (Assess → Plan → Deploy → Support).
 *
 * On mobile (<1024px) and under `prefers-reduced-motion`: stacked
 * chapters, numbers stay large, NO pinning, NO scrubbing — the
 * content is identical, only the choreography is removed.
 *
 * W1 integration note: ScrollTrigger reads native scroll position.
 * If Lenis is active, wire `lenis.on("scroll", ScrollTrigger.update)`
 * in App and call `ScrollTrigger.refresh()` after route changes,
 * or pin positions will go stale.
 */

export type ProcessStep = {
  title: string
  description: string
  whatYouGet: string
  /** what it costs the client in time, e.g. "One 30-minute call" */
  timeCost: string
}

export type ProcessChaptersProps = {
  steps: ProcessStep[]
}

function Chapter({
  step,
  index,
  className,
}: {
  step: ProcessStep
  index: number
  className?: string
}) {
  return (
    <article className={cn("w-full", className)}>
      <div className="site-grid items-start">
        <div className="col-span-12 lg:col-span-3">
          <span
            aria-hidden="true"
            className="gold-numeral tabular-nums"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="col-span-12 lg:col-span-9">
          <h3 className="type-h2 text-pine-900">{step.title}</h3>
          <p className="type-lead mt-4 max-w-prose">{step.description}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="border-t border-gold-500/40 pt-4">
              <dt className="text-sm font-semibold text-pine-800">What you get</dt>
              <dd className="mt-2 text-[17px] leading-[1.5] text-pine-800">
                {step.whatYouGet}
              </dd>
            </div>
            <div className="border-t border-gold-500/40 pt-4">
              <dt className="text-sm font-semibold text-pine-800">
                What it costs you in time
              </dt>
              <dd className="mt-2 text-[17px] leading-[1.5] text-pine-800">
                {step.timeCost}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  )
}

/** The node path: four numbered nodes joined by a gold line. */
function NodePath({
  steps,
  active,
}: {
  steps: ProcessStep[]
  /** index of the lit node, or -1 for "all outline" (stacked mode) */
  active: number
}) {
  return (
    <ol
      aria-label="Process steps"
      className="flex items-center gap-0"
    >
      {steps.map((step, i) => (
        <li key={step.title} className="flex flex-1 items-center last:flex-none">
          <span
            aria-current={i === active ? "step" : undefined}
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-full border font-display text-lg font-semibold transition-colors duration-300",
              i === active
                ? "border-gold-500 bg-gold-500 text-pine-950"
                : i < active
                  ? "border-gold-500/70 bg-gold-100 text-pine-800"
                  : "border-gold-500/50 bg-cream-50 text-pine-700",
            )}
          >
            {i + 1}
          </span>
          <span className="sr-only">{step.title}</span>
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "h-px flex-1 transition-colors duration-300",
                i < active ? "bg-gold-500" : "bg-gold-500/40",
              )}
            />
          )}
        </li>
      ))}
    </ol>
  )
}

export function ProcessChapters({ steps }: ProcessChaptersProps) {
  const reduced = usePrefersReducedMotion()
  const [wide, setWide] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches,
  )
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLElement | null>(null)
  const panelRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const onChange = () => setWide(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // Pin/scrub only on wide viewports with motion allowed.
  const pinned = wide && !reduced

  useEffect(() => {
    if (!pinned) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${(steps.length - 1) * 100}%`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      })
      for (let i = 1; i < steps.length; i++) {
        tl.to(
          panelRefs.current[i - 1],
          { opacity: 0, y: -30, duration: 1, ease: "none" },
          i - 1,
        )
        tl.fromTo(
          panelRefs.current[i],
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, ease: "none" },
          i - 1,
        )
        // Light the next node as the playhead crosses the boundary.
        // Fires in both directions under scrub.
        tl.call(() => setActive(i), undefined, i)
      }
    }, sectionRef)
    return () => ctx.revert()
    // steps.length only: the array identity may change per render,
    // the choreography depends on its length alone.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinned, steps.length])

  if (!pinned) {
    // Stacked chapters — mobile and reduced-motion. Numbers stay large.
    // Plain divs here: the parent section already supplies
    // max-w-7xl px-6, and `site-container` would double the padding
    // (48px inset) and, with the grid gaps, push the chapters 10px
    // past the viewport at 390px.
    return (
      <div>
        <div>
          <NodePath steps={steps} active={-1} />
        </div>
        <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-24">
          {steps.map((step, i) => (
            <Chapter key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <section ref={sectionRef} aria-label="How we work">
      <div className="flex h-svh flex-col justify-center overflow-hidden">
        <div className="site-container">
          <NodePath steps={steps} active={active} />
        </div>
        <div className="site-container relative mt-12 sm:mt-16">
          {steps.map((step, i) => (
            <div
              key={step.title}
              ref={(el) => {
                panelRefs.current[i] = el
              }}
              className={cn(i > 0 && "absolute inset-0 opacity-0")}
            >
              <Chapter step={step} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
