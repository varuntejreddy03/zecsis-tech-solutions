import { motion } from "motion/react"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"

export type ShowcaseImageProps = {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  imgClassName?: string
  aspectClass?: string
  /** Dark ring for images sitting inside pine-900 containers */
  tone?: "cream" | "pine"
}

/**
 * ShowcaseImage — smooth scroll-in reveal + subtle hover zoom for
 * editorial photographs. Respects prefers-reduced-motion.
 */
export function ShowcaseImage({
  src,
  alt,
  width = 1200,
  height = 675,
  className,
  imgClassName,
  aspectClass = "aspect-[16/10]",
  tone = "cream",
}: ShowcaseImageProps) {
  const reduced = usePrefersReducedMotion()

  const frameClass = cn(
    "group relative overflow-hidden rounded-2xl shadow-sm",
    tone === "pine"
      ? "bg-pine-950 ring-1 ring-gold-500/30"
      : "bg-cream-200 ring-1 ring-cream-300",
    className,
  )

  const imgClasses = cn(
    "w-full object-cover",
    aspectClass,
    !reduced && "transition-transform duration-500 ease-out group-hover:scale-[1.03]",
    imgClassName,
  )

  if (reduced) {
    return (
      <div className={frameClass}>
        <img src={src} alt={alt} width={width} height={height} className={imgClasses} />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={frameClass}
    >
      <img src={src} alt={alt} width={width} height={height} className={imgClasses} />
    </motion.div>
  )
}
