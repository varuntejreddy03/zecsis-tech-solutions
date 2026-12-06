import { useRef, type ReactNode } from "react"
import { motion, useMotionValue, useSpring } from "motion/react"
import { MessageCircle, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "../lib/site"
import { BorderBeam } from "./ui/border-beam"
import { BlurFade } from "./ui/blur-fade"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"

/**
 * CTA band — "Talk to an engineer, not a sales queue."
 *
 * W3: a gold BorderBeam travels slowly around the pine panel, and the
 * primary call button is subtly magnetic (≤6px toward the pointer,
 * fine pointers only) with a gold shimmer sweep on hover. Restrained
 * on purpose — one beam, one magnetic button, no other motion here.
 * Reduced motion: no beam (static gold-tinted border instead), no
 * magnetism, no shimmer.
 */
function MagneticCallButton({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 })

  const magnetic =
    !reduced &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches

  return (
    <motion.a
      ref={ref}
      href={PHONE_TEL}
      className="btn-shimmer inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-base font-semibold text-pine-950 hover:bg-gold-400"
      style={magnetic ? { x: sx, y: sy } : undefined}
      onPointerMove={(e) => {
        if (!magnetic || !ref.current) return
        const rect = ref.current.getBoundingClientRect()
        x.set((e.clientX - (rect.left + rect.width / 2)) * 0.18)
        y.set((e.clientY - (rect.top + rect.height / 2)) * 0.18)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.a>
  )
}

export function Cta() {
  const reduced = usePrefersReducedMotion()

  return (
    <section aria-label="Get in touch" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <BlurFade>
        <div
          className={
            "relative overflow-hidden rounded-2xl bg-pine-800 px-6 py-12 text-center sm:px-12 " +
            (reduced ? "border border-gold-500/50" : "")
          }
        >
          {!reduced && (
            <BorderBeam
              size={120}
              duration={8}
              colorFrom="#c89b3c"
              colorTo="#e3c078"
              borderWidth={2}
            />
          )}
          <h2 className="font-display relative mx-auto max-w-2xl text-3xl font-semibold text-cream-100 sm:text-5xl">
            Talk to an engineer,{" "}
            <span className="text-gold-400 italic">not a sales queue.</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-pine-100">
            Call us or send a message — tell us what you need and we will
            talk it through with you.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticCallButton>
              <Phone className="size-5" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </MagneticCallButton>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-cream-100 px-6 py-3 text-base font-semibold text-cream-100 hover:bg-pine-700"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>
        </div>
      </BlurFade>
    </section>
  )
}
