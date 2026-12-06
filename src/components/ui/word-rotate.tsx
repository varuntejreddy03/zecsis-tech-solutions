import { useEffect, useState } from "react"
import {
  AnimatePresence,
  motion,
  MotionConfig,
  type MotionProps,
} from "motion/react"

import { cn } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion"

interface WordRotateProps {
  words: string[]
  duration?: number
  motionProps?: MotionProps
  className?: string
  /**
   * W3: gate the rotation on the loader handoff. While `start` is
   * false the first word renders statically (no interval, no motion),
   * so the hero entrance is never hidden behind the loader overlay.
   */
  start?: boolean
}

/**
 * Magic UI WordRotate, vendored from magicui.design — with two W3 edits:
 * 1. Renders an inline `span` (not an `h1`) so it can sit inside the
 *    hero `<h1>` without invalid nesting.
 * 2. Stable width, zero reflow: every word is also rendered once as an
 *    invisible grid-cell sizer, so the wrapper is always as wide as the
 *    longest word ("Networking & Servers") and the H1 never reflows as
 *    words rotate.
 * Under `prefers-reduced-motion` the first word renders statically and
 * the interval never starts.
 */
export function WordRotate({
  words,
  duration = 2500,
  motionProps = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -14 },
    transition: { duration: 0.3, ease: "easeOut" },
  },
  className,
  start = true,
}: WordRotateProps) {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!start || reduced) return
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, duration)
    return () => clearInterval(interval)
  }, [words, duration, start, reduced])

  const sizers = words.map((word) => (
    <span
      key={word}
      aria-hidden="true"
      className="invisible col-start-1 row-start-1 whitespace-nowrap"
    >
      {word}
    </span>
  ))

  if (!start || reduced) {
    return (
      <span className={cn("inline-grid align-baseline", className)}>
        {sizers}
        <span className="col-start-1 row-start-1 whitespace-nowrap">
          {words[0]}
        </span>
      </span>
    )
  }

  return (
    <span className={cn("inline-grid align-baseline", className)}>
      {sizers}
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={words[index]}
            className="col-start-1 row-start-1 whitespace-nowrap"
            {...motionProps}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </MotionConfig>
    </span>
  )
}
