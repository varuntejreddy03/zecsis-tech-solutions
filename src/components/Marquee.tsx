import { SERVICES } from "../lib/site"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { Marquee as MarqueeUI } from "./ui/marquee"

/**
 * Marquee strip — the five service names scrolling under the hero.
 * Magic UI marquee (vendored): calm 45s loop, pauses on hover.
 * Under prefers-reduced-motion the strip renders as a static,
 * centred, wrapping row — no animation at all.
 */
export function Marquee() {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return (
      <section
        aria-label="Services at a glance"
        className="overflow-hidden border-y border-pine-800 bg-pine-800 py-3"
      >
        <p className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-sm font-semibold tracking-widest whitespace-nowrap text-cream-100 uppercase">
          {SERVICES.map((service) => (
            <span key={service} className="flex items-center gap-8">
              {service}
              <span aria-hidden="true" className="text-gold-400">
                ✦
              </span>
            </span>
          ))}
        </p>
      </section>
    )
  }

  return (
    <section
      aria-label="Services at a glance"
      className="overflow-hidden border-y border-pine-800 bg-pine-800"
    >
      <MarqueeUI pauseOnHover repeat={4} className="[--duration:45s] [--gap:2rem]">
        <span className="flex items-center gap-8 text-sm font-semibold tracking-widest whitespace-nowrap text-cream-100 uppercase">
          {SERVICES.map((service) => (
            <span key={service} className="flex items-center gap-8">
              {service}
              <span aria-hidden="true" className="text-gold-400">
                ✦
              </span>
            </span>
          ))}
        </span>
      </MarqueeUI>
    </section>
  )
}
