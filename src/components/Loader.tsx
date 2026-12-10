import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { LOADER_DONE_EVENT, LOADER_SEEN_KEY } from "../lib/use-loader-ready"

/**
 * Loader — the Z-globe mark builds in, then hands off to the hero.
 * First visit only (sessionStorage flag); never exceeds ~1.2s total:
 * globe circle + meridians draw 0–0.7s, the gold Z draws 0.35–0.8s,
 * the wordmark fades in at 0.7s, the overlay fades out 1.0–1.2s.
 * On dismiss it sets the seen flag and dispatches `LOADER_DONE_EVENT`
 * so the hero can start its headline entrance exactly then.
 * Reduced motion: static logo, gone in ~0.5s, no build animation.
 */
export function Loader() {
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState<"build" | "leaving" | "done">(() => {
    try {
      return sessionStorage.getItem(LOADER_SEEN_KEY) === "1"
        ? "done"
        : "build"
    } catch {
      return "build"
    }
  })

  useEffect(() => {
    if (phase === "done") return
    const leaveAt = reduced ? 300 : 1000
    const doneAt = reduced ? 500 : 1200
    // One timer per phase: the "build" timer only moves to "leaving",
    // and the "leaving" timer finishes the job. (Previously a single
    // effect scheduled both timers and its cleanup — which runs when
    // the phase changes — cancelled the "done" timer, so the overlay
    // faded to opacity 0 but never unmounted and kept swallowing
    // every click on a first visit.)
    const at = phase === "build" ? leaveAt : doneAt - leaveAt
    const t = window.setTimeout(
      () => {
        if (phase === "build") {
          setPhase("leaving")
          return
        }
        try {
          sessionStorage.setItem(LOADER_SEEN_KEY, "1")
        } catch {
          /* sessionStorage unavailable — loader just shows again next visit */
        }
        window.dispatchEvent(new Event(LOADER_DONE_EVENT))
        setPhase("done")
      },
      at,
    )
    return () => window.clearTimeout(t)
  }, [phase, reduced])

  if (phase === "done") return null

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream-100${
        // While fading out the overlay is invisible — it must not
        // swallow clicks in its final 200ms either.
        phase === "leaving" ? " pointer-events-none" : ""
      }`}
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {reduced ? (
        <span className="flex size-28 items-center justify-center rounded-full bg-pine-800 ring-1 ring-gold-500/60">
          <img src="/logo.png" alt="" width={96} height={91} className="h-24 w-auto" />
        </span>
      ) : (
        <>
          {/* Z-globe mark, drawn stroke by stroke (echoes the logo). */}
          <svg
            viewBox="0 0 120 120"
            className="size-28"
            fill="none"
            aria-hidden="true"
          >
            <motion.circle
              cx="60"
              cy="60"
              r="46"
              stroke="#0e3b2e"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <motion.ellipse
              cx="60"
              cy="60"
              rx="46"
              ry="18"
              stroke="#0e3b2e"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            />
            <motion.ellipse
              cx="60"
              cy="60"
              rx="18"
              ry="46"
              stroke="#0e3b2e"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            />
            <motion.path
              d="M40 40 H80 L40 80 H80"
              stroke="#c89b3c"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
            />
          </svg>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.25 }}
            className="font-display mt-4 text-lg font-semibold tracking-[0.35em] text-pine-800 uppercase"
          >
            Zecsis
          </motion.p>
        </>
      )}
    </motion.div>
  )
}
