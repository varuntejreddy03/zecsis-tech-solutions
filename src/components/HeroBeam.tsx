import { useEffect, useRef, useState } from "react"
import {
  Briefcase,
  LifeBuoy,
  Network,
  Palette,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import { motion, useMotionTemplate, useMotionValue } from "motion/react"
import { AnimatedBeam } from "./ui/animated-beam"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"

/**
 * W3 — HeroBeam: the card's network-globe idea, alive.
 * A central "Z" hub connected by Magic UI AnimatedBeams to the five
 * service nodes. Beams are gold → pine gradients travelling along
 * curved paths; a faint pointer-following gold glow sits behind the
 * nodes (transforms/opacity only).
 *
 * Motion budget / hard rules:
 * - Beam animation runs ONLY when: no prefers-reduced-motion, viewport
 *   ≥640px, the container is in view, and the tab is visible. Any of
 *   those failing → static SVG lines + nodes (same layout, no loop).
 * - A static SVG line layer is always rendered underneath, so the
 *   network reads even before AnimatedBeam measures its paths.
 * - The container (`#hero-beam`, min-h 260/320) is owned by Hero.tsx
 *   and untouched here — no layout shift when beams mount.
 */

type NodeDef = {
  icon: LucideIcon
  label: string
  /** position in % of the container */
  x: number
  y: number
  curvature: number
  duration: number
  delay: number
}

const NODES: NodeDef[] = [
  { icon: LifeBuoy, label: "IT Support", x: 12, y: 24, curvature: -32, duration: 5, delay: 0 },
  { icon: Network, label: "Networking", x: 30, y: 9, curvature: 24, duration: 6, delay: 0.6 },
  { icon: Palette, label: "Web Design", x: 70, y: 9, curvature: -24, duration: 5.5, delay: 1.2 },
  { icon: ShieldCheck, label: "Cybersecurity", x: 88, y: 26, curvature: 32, duration: 6.5, delay: 0.4 },
  { icon: Briefcase, label: "Freelancing", x: 50, y: 87, curvature: 0, duration: 5, delay: 0.9 },
]

const HUB = { x: 50, y: 47 }

export function HeroBeam() {
  const reduced = usePrefersReducedMotion()
  const containerRef = useRef<HTMLElement | null>(null)
  const hubRef = useRef<HTMLElement | null>(null)
  // Stable ref objects (identity never changes) for AnimatedBeam.
  const nodeRefs = useRef(
    NODES.map(() => ({ current: null as HTMLElement | null })),
  )
  const [inView, setInView] = useState(true)
  const [docVisible, setDocVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  )
  const [narrow, setNarrow] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 639px)").matches,
  )

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    )
    io.observe(el)
    const onVisibility = () => setDocVisible(!document.hidden)
    document.addEventListener("visibilitychange", onVisibility)
    const mq = window.matchMedia("(max-width: 639px)")
    const onMq = () => setNarrow(mq.matches)
    mq.addEventListener("change", onMq)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      mq.removeEventListener("change", onMq)
    }
  }, [])

  // The beam loop runs only when every gate passes.
  const live = !reduced && !narrow && inView && docVisible

  // Pointer glow (MotionValues — no re-render per pointermove).
  const glowX = useMotionValue(-400)
  const glowY = useMotionValue(-400)
  const glow = useMotionTemplate`radial-gradient(200px circle at ${glowX}px ${glowY}px, rgba(200, 155, 60, 0.16), transparent 70%)`

  return (
    <div
      ref={(el) => {
        containerRef.current = el
      }}
      className="absolute inset-0 overflow-hidden"
      onPointerMove={(e) => {
        if (!live) return
        const rect = e.currentTarget.getBoundingClientRect()
        glowX.set(e.clientX - rect.left)
        glowY.set(e.clientY - rect.top)
      }}
      onPointerLeave={() => {
        glowX.set(-400)
        glowY.set(-400)
      }}
    >
      {/* Pointer glow — transform/opacity only, pointer-events none. */}
      {live && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: glow }}
        />
      )}

      {/* Static network layer: always on, so the globe reads with the
          beam loop off (mobile / reduced motion / hidden tab). */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <ellipse
          cx={HUB.x}
          cy={HUB.y}
          rx="34"
          ry="30"
          fill="none"
          stroke="#0e3b2e"
          strokeOpacity="0.12"
          strokeWidth="0.4"
          strokeDasharray="1.5 1.5"
          vectorEffect="non-scaling-stroke"
        />
        {NODES.map((node) => (
          <line
            key={node.label}
            x1={HUB.x}
            y1={HUB.y}
            x2={node.x}
            y2={node.y}
            stroke="#0e3b2e"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* Animated beams — mounted only while the loop is live, so no
          animation work happens on mobile, hidden tabs, or for
          reduced-motion users. */}
      {live &&
        NODES.map((node, i) => (
          <AnimatedBeam
            key={node.label}
            containerRef={containerRef}
            fromRef={hubRef}
            toRef={nodeRefs.current[i]}
            curvature={node.curvature}
            duration={node.duration}
            delay={node.delay}
            pathColor="#0e3b2e"
            pathWidth={1.5}
            pathOpacity={0.12}
            gradientStartColor="#c89b3c"
            gradientStopColor="#2f7760"
          />
        ))}

      {/* Hub — the Z mark. */}
      <div
        ref={(el) => {
          hubRef.current = el
        }}
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
      >
        <span className="relative flex size-14 items-center justify-center rounded-full bg-pine-800 shadow-md sm:size-16">
          {live && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full border border-gold-500/50 [animation-duration:2.8s]"
            />
          )}
          <span className="font-display text-2xl font-semibold text-gold-400 sm:text-3xl">
            Z
          </span>
        </span>
        <span className="mt-2 block text-center text-[11px] font-semibold tracking-widest text-pine-700 uppercase">
          One team
        </span>
      </div>

      {/* Service nodes. */}
      {NODES.map((node, i) => (
        <div
          key={node.label}
          ref={(el) => {
            nodeRefs.current[i].current = el
          }}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          <span
            className={cn(
              "flex size-11 items-center justify-center rounded-full border border-gold-500/60 bg-cream-50 shadow-sm",
              "sm:size-12",
            )}
          >
            <node.icon className="size-5 text-pine-800" aria-hidden="true" />
          </span>
          <span className="mt-1.5 block text-center text-[11px] font-semibold whitespace-nowrap text-pine-700">
            {node.label}
          </span>
        </div>
      ))}
    </div>
  )
}
