import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * W1 (routing) — scroll to the top of the page on every route change.
 * Goes through the Lenis instance when one exists (App.tsx exposes it
 * as `window.__zecsisLenis`; `immediate: true` so the new page never
 * animates in from a scrolled position), and falls back to a plain
 * native scroll when Lenis is off (e.g. prefers-reduced-motion).
 */
export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    const lenis = window.__zecsisLenis
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname])

  return null
}
