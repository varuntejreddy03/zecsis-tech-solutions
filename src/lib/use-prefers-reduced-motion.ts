import { useEffect, useState } from "react"

/**
 * W3 — reduced-motion hook. Single source of truth for every motion
 * component: when the user prefers reduced motion, animations render
 * instantly (or not at all) and Lenis stays off. Listens for live
 * changes to the media query.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return reduced
}
