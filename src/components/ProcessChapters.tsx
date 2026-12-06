import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"

/**
 * ProcessChapters: the four process chapters.
 * On desktop (≥1024px) with motion allowed, the section pins cleanly
 * beneath the sticky nav and transitions sequentially between chapters
 * (outgoing fades out before incoming enters so text never overlaps),
 * while the step bar tracks progress.
 *
 * On mobile (<1024px) and under `prefers-reduced-motion`, chapters
 * stack cleanly with zero pinning or scrubbing.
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
        <div className="section-rail">
          <span aria-hidden="true" className="gold-numeral tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="section-main">
          <h3 className="type-h2-compact text-pine-900">{step.title}</h3>
          <p className="type-lead mt-3 max-w-prose">{step.description}</p>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="border-t border-gold-500/40 pt-4">
              <dt className="text-sm font-semibold text-pine-800">
                What you get
              </dt>
              <dd className="mt-1.5 text-[15px] leading-[1.5] text-pine-700">
                {step.whatYouGet}
              </dd>
            </div>
            <div className="border-t border-gold-500/40 pt-4">
              <dt className="text-sm font-semibold text-pine-800">
                What it costs you in time
              </dt>
              <dd className="mt-1.5 text-[15px] leading-[1.5] text-pine-700">
                {step.timeCost}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  )
}

/** The node path: four numbered nodes with step names joined by a gold line. */
function NodePath({
  steps,
  active,
}: {
  steps: ProcessStep[]
  /** index of the lit node, or -1 for "all outline" (stacked mode) */
  active: number
}) {
  return (
    <ol aria-label="Process steps" className="flex items-center gap-0">
      {steps.map((step, i) => (
        <li key={step.title} className="flex flex-1 items-center last:flex-none">
          <div className="flex items-center gap-2.5">
            <span
              aria-current={i === active ? "step" : undefined}
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full border font-display text-base font-semibold tabular-nums transition-colors duration-300",
                i === active
                  ? "border-gold-500 bg-gold-500 text-pine-950"
                  : i < active
                    ? "border-gold-500/70 bg-gold-100 text-pine-800"
                    : "border-gold-500/45 bg-cream-50 text-pine-700",
              )}
            >
              {i + 1}
            </span>
            <span
              className={cn(
                "hidden text-sm font-semibold transition-colors duration-300 sm:inline",
                i === active ? "text-pine-900" : "text-pine-600",
              )}
            >
              {step.title}
            </span>
          </div>
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "mx-3 h-px flex-1 transition-colors duration-300",
                i < active ? "bg-gold-500" : "bg-gold-500/35",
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
  const sectionRef = useRef<HTMLDivElement | null>(null)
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
          start: "top 96px",
          end: `+=${(steps.length - 1) * 75}%`,
          scrub: 0.4,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              steps.length - 1,
              Math.max(0, Math.floor(self.progress * (steps.length - 1) + 0.65)),
            )
            setActive(idx)
          },
        },
      })
      for (let i = 1; i < steps.length; i++) {
        // Sequential handoff: outgoing clears before incoming enters,
        // leaving a wide full-opacity plateau for each chapter.
        const segStart = i - 1
        tl.to(
          panelRefs.current[i - 1],
          { opacity: 0, y: -16, duration: 0.22, ease: "power1.in" },
          segStart,
        )
        tl.fromTo(
          panelRefs.current[i],
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.26, ease: "power2.out" },
          segStart + 0.26,
        )
        tl.to({}, { duration: 0.48 }, segStart + 0.52)
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [pinned, steps.length])

  if (!pinned) {
    return (
      <div>
        <div>
          <NodePath steps={steps} active={-1} />
        </div>
        <div className="mt-10 space-y-16 sm:mt-14 sm:space-y-20">
          {steps.map((step, i) => (
            <Chapter key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div ref={sectionRef} className="pt-2">
      <div className="flex min-h-[340px] flex-col justify-start">
        <NodePath steps={steps} active={active} />
        <div className="relative mt-8 min-h-[250px]">
          {steps.map((step, i) => (
            <div
              key={step.title}
              ref={(el) => {
                panelRefs.current[i] = el
              }}
              className={cn(
                "w-full",
                i > 0 && "pointer-events-none absolute inset-x-0 top-0 opacity-0",
              )}
            >
              <Chapter step={step} index={i} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
