import type { ReactNode } from "react"
import { BlurFade } from "./ui/blur-fade"
import { cn } from "../lib/utils"

/**
 * SectionHeading: numbered section heading. The number sits in the
 * left rail on desktop (`.section-rail` / `.section-main`, 12-col
 * grid) and stacks above the heading on mobile. Optional `railLabel`
 * sits quietly under the numeral in the rail (never as an eyebrow
 * above the H2). A hairline gold rule closes the block.
 */
export type SectionHeadingProps = {
  /** section number, e.g. "01" */
  number: string
  /** the heading itself */
  title: ReactNode
  /** optional label placed under the numeral in the left rail */
  railLabel?: string
  tone?: "cream" | "pine"
  /**
   * Stacked layout: numeral above the heading, no 12-col grid.
   * Use when the heading sits inside a narrow column (4–5 cols).
   */
  compact?: boolean
}

export function SectionHeading({
  number,
  title,
  railLabel,
  tone = "cream",
  compact = false,
}: SectionHeadingProps) {
  const pine = tone === "pine"

  const numeral = (
    <div className="flex flex-col gap-1.5">
      <span
        aria-hidden="true"
        className={cn("gold-numeral tabular-nums", pine && "text-gold-400")}
      >
        {number}
      </span>
      <span className="sr-only">Section {number}</span>
      {railLabel && (
        <span
          className={cn(
            "text-sm font-semibold",
            pine ? "text-cream-200" : "text-pine-800",
          )}
        >
          {railLabel}
        </span>
      )}
    </div>
  )

  const body = (
    <>
      <h2
        className={cn(
          compact ? "type-h2-compact" : "type-h2",
          pine ? "text-cream-100" : "text-pine-900",
        )}
      >
        {title}
      </h2>
      <div aria-hidden="true" className="rule-gold mt-5 sm:mt-6" />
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
