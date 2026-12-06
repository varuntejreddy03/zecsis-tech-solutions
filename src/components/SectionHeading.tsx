import type { ReactNode } from "react"
import { BlurFade } from "./ui/blur-fade"
import { cn } from "../lib/utils"

/**
 * W3 — SectionHeading: numbered section heading (redesign §4, after
 * Immersive Garden's illuminated numerals). The number sits in the
 * left rail on desktop (`.section-rail` / `.section-main`, 12-col
 * grid) and stacks above the heading on mobile. A hairline gold
 * rule closes the block.
 *
 * `tone="cream"` for cream pages (pine text), `tone="pine"` for dark
 * pine fields (cream text, gold eyebrow).
 */
export type SectionHeadingProps = {
  /** section number, e.g. "01" */
  number: string
  /** small-caps label above the heading, e.g. "Services" */
  eyebrow: string
  /** the heading itself — usually with one `.accent-word` span max */
  title: ReactNode
  tone?: "cream" | "pine"
  /**
   * Stacked layout: numeral above the heading, no 12-col grid.
   * Use when the heading sits inside a narrow column (4–5 cols):
   * the grid's fixed gaps exceed a ~400px container, its tracks
   * collapse to zero, and the heading overflows into the next
   * column (seen on About 01 / Home 02 at desktop width).
   */
  compact?: boolean
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  tone = "cream",
  compact = false,
}: SectionHeadingProps) {
  const pine = tone === "pine"

  const numeral = (
    <>
      <span
        aria-hidden="true"
        className={cn("gold-numeral", pine && "text-gold-400")}
      >
        {number}
      </span>
      <span className="sr-only">Section {number}</span>
    </>
  )

  const body = (
    <>
      <p
        className={cn(
          "eyebrow",
          pine ? "text-gold-300" : "text-pine-600",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "type-h2 mt-4",
          pine ? "text-cream-100" : "text-pine-900",
        )}
      >
        {title}
      </h2>
      <div aria-hidden="true" className="rule-gold mt-8" />
    </>
  )

  if (compact) {
    return (
      <BlurFade>
        <div className="flex flex-col items-start gap-4">
          {numeral}
          {body}
        </div>
      </BlurFade>
    )
  }

  return (
    <BlurFade>
      <div className="site-grid">
        <div className="section-rail">{numeral}</div>
        <div className="section-main">{body}</div>
      </div>
    </BlurFade>
  )
}
