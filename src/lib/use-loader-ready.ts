import { useEffect, useState } from "react"

/**
 * W3 — loader handoff. The Loader shows on first visit only
 * (sessionStorage flag) and dismisses after ≤1.2s, dispatching
 * `LOADER_DONE_EVENT`. The hero listens via `useLoaderReady()` and
 * only starts its headline entrance once the loader is gone, so the
 * word-by-word reveal is never hidden behind the overlay. The 1.5s
 * fallback covers a loader that never fires (e.g. an error path) —
 * the hero must never stay invisible.
 */
export const LOADER_SEEN_KEY = "zecsis-loader-seen"
export const LOADER_DONE_EVENT = "zecsis:loader-done"

export function useLoaderReady(): boolean {
  const [ready, setReady] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(LOADER_SEEN_KEY) === "1"
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (ready) return
    const onDone = () => setReady(true)
    window.addEventListener(LOADER_DONE_EVENT, onDone)
    const fallback = window.setTimeout(() => setReady(true), 1500)
    return () => {
      window.removeEventListener(LOADER_DONE_EVENT, onDone)
      window.clearTimeout(fallback)
    }
  }, [ready])

  return ready
}
