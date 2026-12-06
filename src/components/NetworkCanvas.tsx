import { useEffect, useRef, useState } from "react"
import {
  NETWORK_LAYOUTS,
  type NetworkVariant,
} from "../lib/network-layouts"
import { NetworkSvg } from "./NetworkSvg"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"

/**
 * NetworkCanvas: the live network, unboxed.
 * Combines the Zecsis service constellation (`NETWORK_LAYOUTS`) with
 * a 3D-projected rotating particle ring around the right-side hub so the
 * hero carries dimensional depth without stock photography.
 *
 * Below 640px and under `prefers-reduced-motion`, renders the static
 * NetworkSvg fallback cleanly. Pauses off-screen and on hidden tabs.
 */

export type NetworkCanvasProps = {
  variant: NetworkVariant
  className?: string
  /** Set false when rendered inside its own dedicated frame without hero text over it. */
  scrim?: boolean
}

const LAYOUT_W = 1000
const LAYOUT_H = 620
const POINTER_RADIUS = 150
const POINTER_PUSH = 14

const HERO_SCRIM_CLASS =
  "pointer-events-none absolute inset-0 bg-[rgba(10,46,36,0.84)] sm:bg-[linear-gradient(96deg,rgba(10,46,36,0.96)_0%,rgba(10,46,36,0.88)_42%,rgba(10,46,36,0.34)_66%,rgba(10,46,36,0.04)_100%)]"

type LiveNode = {
  baseX: number
  baseY: number
  x: number
  y: number
  phase: number
  speed: number
}

type RingParticle = {
  angle: number
  ringRadius: number
  yOffset: number
  size: number
  tone: "gold" | "emerald"
  speed: number
}

function createRingParticles(): RingParticle[] {
  const particles: RingParticle[] = []
  const count = 110
  for (let i = 0; i < count; i++) {
    const t = i / count
    const angle = t * Math.PI * 2 + (i % 7) * 0.13
    // Layered orbital band around the hub
    const band = (i % 5) - 2
    particles.push({
      angle,
      ringRadius: 132 + band * 20 + Math.sin(i * 1.9) * 14,
      yOffset: Math.cos(i * 2.3) * 38,
      size: 1.5 + (i % 4) * 0.55,
      tone: i % 3 === 0 ? "emerald" : "gold",
      speed: 0.14 + (i % 3) * 0.03,
    })
  }
  return particles
}

const RING_PARTICLES = createRingParticles()

function layoutToCss(
  layoutX: number,
  layoutY: number,
  w: number,
  h: number,
): { x: number; y: number } {
  return { x: (layoutX / LAYOUT_W) * w, y: (layoutY / LAYOUT_H) * h }
}

function LiveNetwork({
  variant,
  className,
  scrim = true,
}: NetworkCanvasProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef({ x: -9999, y: -9999, active: false })
  const nodesRef = useRef<LiveNode[]>([])
  const pulsesRef = useRef<number[]>([])
  const [inView, setInView] = useState(true)
  const [docVisible, setDocVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  )

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 },
    )
    io.observe(el)
    const onVisibility = () => setDocVisible(!document.hidden)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const layout = NETWORK_LAYOUTS[variant]
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let running = false

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(rect.width, 1)
      h = Math.max(rect.height, 1)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      nodesRef.current = layout.nodes.map((n, i) => {
        const { x, y } = layoutToCss(n.x, n.y, w, h)
        return {
          baseX: x,
          baseY: y,
          x,
          y,
          phase: i * 1.7,
          speed: 0.35 + (i % 3) * 0.12,
        }
      })
      pulsesRef.current = layout.edges.map((_, i) => (i * 0.37) % 1)
    }

    const draw = (t: number) => {
      const nodes = nodesRef.current
      const pointer = pointerRef.current
      const dt = last === 0 ? 0.016 : Math.min((t - last) / 1000, 0.05)
      last = t
      const time = t / 1000

      ctx.clearRect(0, 0, w, h)

      // Determine focal hub for the 3D particle ring (hub node or right-side anchor).
      const hubIndex = layout.nodes.findIndex((n) => n.kind === "hub")
      const hubNode = hubIndex >= 0 ? nodes[hubIndex] : undefined
      const centerX = hubNode ? hubNode.x : w * 0.76
      const centerY = hubNode ? hubNode.y : h * 0.5
      const ringScale = Math.min(w, h) / 520

      // Subtle radial depth aura behind the right-side hub
      const aura = ctx.createRadialGradient(
        centerX,
        centerY,
        12,
        centerX,
        centerY,
        250 * ringScale,
      )
      aura.addColorStop(0, "rgba(200, 155, 60, 0.14)")
      aura.addColorStop(0.5, "rgba(47, 119, 96, 0.10)")
      aura.addColorStop(1, "rgba(10, 46, 36, 0)")
      ctx.fillStyle = aura
      ctx.fillRect(0, 0, w, h)

      // Pointer glow (subtle 5% gold).
      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          220,
        )
        glow.addColorStop(0, "rgba(200, 155, 60, 0.05)")
        glow.addColorStop(1, "rgba(200, 155, 60, 0)")
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, w, h)
      }

      // Project 3D particle ring around the hub center.
      const tiltX = pointer.active
        ? ((pointer.y - centerY) / Math.max(h, 1)) * 0.25 + 0.42
        : 0.42 + Math.sin(time * 0.22) * 0.08
      const cosTilt = Math.cos(tiltX)
      const sinTilt = Math.sin(tiltX)

      for (const p of RING_PARTICLES) {
        const a = p.angle + time * p.speed
        const rx = Math.cos(a) * p.ringRadius * ringScale
        const rz = Math.sin(a) * p.ringRadius * ringScale
        const ry = p.yOffset * ringScale

        // Rotate around X axis for perspective tilt
        const py = ry * cosTilt - rz * sinTilt
        const pz = ry * sinTilt + rz * cosTilt
        const perspective = 480 / (480 + pz)
        const sx = centerX + rx * perspective
        const sy = centerY + py * perspective
        const depthAlpha = Math.max(0.14, Math.min(0.85, (perspective - 0.65) * 1.4))

        ctx.fillStyle =
          p.tone === "gold"
            ? `rgba(227, 192, 120, ${depthAlpha.toFixed(2)})`
            : `rgba(127, 179, 157, ${(depthAlpha * 0.75).toFixed(2)})`
        ctx.beginPath()
        ctx.arc(sx, sy, p.size * perspective, 0, Math.PI * 2)
        ctx.fill()
      }

      // Node drift + gentle pointer repulsion.
      for (const n of nodes) {
        const driftX = Math.sin(time * n.speed + n.phase) * 5
        const driftY = Math.cos(time * n.speed * 0.8 + n.phase) * 5
        let targetX = n.baseX + driftX
        let targetY = n.baseY + driftY
        if (pointer.active) {
          const dx = n.baseX - pointer.x
          const dy = n.baseY - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist > 0.01 && dist < POINTER_RADIUS) {
            const push = (1 - dist / POINTER_RADIUS) * POINTER_PUSH
            targetX += (dx / dist) * push
            targetY += (dy / dist) * push
          }
        }
        n.x += (targetX - n.x) * 0.08
        n.y += (targetY - n.y) * 0.08
      }

      // Edges + travelling gold pulses.
      layout.edges.forEach(([a, b], i) => {
        const na = nodes[a]
        const nb = nodes[b]
        if (!na || !nb) return
        ctx.strokeStyle = "rgba(200, 155, 60, 0.30)"
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(na.x, na.y)
        ctx.lineTo(nb.x, nb.y)
        ctx.stroke()

        pulsesRef.current[i] = (pulsesRef.current[i] + dt * 0.12) % 1
        const p = pulsesRef.current[i]
        const px = na.x + (nb.x - na.x) * p
        const py = na.y + (nb.y - na.y) * p
        ctx.fillStyle = "rgba(227, 192, 120, 0.25)"
        ctx.beginPath()
        ctx.arc(px, py, 6, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "#e3c078"
        ctx.beginPath()
        ctx.arc(px, py, 2.4, 0, Math.PI * 2)
        ctx.fill()
      })

      // Constellation nodes and hub.
      layout.nodes.forEach((node, i) => {
        const n = nodes[i]
        if (!n) return

        if (node.kind === "small") {
          ctx.fillStyle = "rgba(200, 155, 60, 0.9)"
          ctx.beginPath()
          ctx.arc(n.x, n.y, 3.5, 0, Math.PI * 2)
          ctx.fill()
          return
        }

        if (node.kind === "hub") {
          ctx.strokeStyle = "rgba(227, 192, 120, 0.28)"
          ctx.lineWidth = 1
          ctx.setLineDash([2, 6])
          ctx.beginPath()
          ctx.arc(n.x, n.y, 58, 0, Math.PI * 2)
          ctx.stroke()
          ctx.strokeStyle = "rgba(227, 192, 120, 0.60)"
          ctx.setLineDash([2, 5])
          ctx.beginPath()
          ctx.arc(n.x, n.y, 38, 0, Math.PI * 2)
          ctx.stroke()
          ctx.setLineDash([])
          ctx.fillStyle = "#0a2e24"
          ctx.strokeStyle = "#e3c078"
          ctx.lineWidth = 1.75
          ctx.beginPath()
          ctx.arc(n.x, n.y, 28, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          if (node.hubIcon === "phone") {
            ctx.strokeStyle = "#e3c078"
            ctx.lineWidth = 4
            ctx.lineCap = "round"
            ctx.beginPath()
            ctx.arc(n.x, n.y, 11, Math.PI * 0.75, Math.PI * 1.75)
            ctx.stroke()
            ctx.fillStyle = "#e3c078"
            ctx.beginPath()
            ctx.arc(n.x - 8, n.y + 8, 3, 0, Math.PI * 2)
            ctx.arc(n.x + 8, n.y - 8, 3, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.fillStyle = "#e3c078"
            ctx.font = "600 26px 'Instrument Sans Variable', ui-sans-serif, sans-serif"
            ctx.textAlign = "center"
            ctx.textBaseline = "middle"
            ctx.fillText("Z", n.x, n.y + 1)
          }
        } else {
          const r = node.number ? 19 : 8
          ctx.fillStyle = "#0a2e24"
          ctx.strokeStyle = "#c89b3c"
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          if (node.number) {
            ctx.fillStyle = "#e3c078"
            ctx.font = "600 15px 'Instrument Sans Variable', ui-sans-serif, sans-serif"
            ctx.textAlign = "center"
            ctx.textBaseline = "middle"
            ctx.fillText(node.number, n.x, n.y + 0.5)
          }
        }
      })
    }

    const loop = (t: number) => {
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running) return
      running = true
      last = 0
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    resize()
    if (inView && docVisible) start()

    return () => {
      stop()
      ro.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, inView, docVisible])

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={VARIANT_LABELS[variant]}
      className={cn("absolute inset-0 overflow-hidden", className)}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        }
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: -9999, y: -9999, active: false }
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />
      {scrim && <div aria-hidden="true" className={HERO_SCRIM_CLASS} />}
    </div>
  )
}

const VARIANT_LABELS: Record<NetworkVariant, string> = {
  home: "Live 3D particle network of the five Zecsis services connected to one team",
  services: "Live network of five service hubs linked together",
  about: "Live network: one line connecting your business to Zecsis",
  process:
    "Live network: a path through four steps: Assess, Plan, Deploy, Support",
  contact:
    "Live network: call, WhatsApp, email and the enquiry form converging on one phone",
}

/**
 * Full-bleed live network background. Below 640px or under
 * `prefers-reduced-motion` this renders the static NetworkSvg
 * instead — same constellation, no animation, no dead box.
 */
export function NetworkCanvas({
  variant,
  className,
  scrim = true,
}: NetworkCanvasProps) {
  const reduced = usePrefersReducedMotion()
  const [narrow, setNarrow] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 639px)").matches,
  )

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)")
    const onChange = () => setNarrow(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  if (reduced || narrow) {
    return (
      <div className={cn("absolute inset-0 overflow-hidden", className)}>
        <NetworkSvg
          variant={variant}
          tone="dark"
          showLabels={false}
          className="absolute inset-0 h-full w-full"
        />
        {scrim && <div aria-hidden="true" className={HERO_SCRIM_CLASS} />}
      </div>
    )
  }

  return <LiveNetwork variant={variant} className={className} scrim={scrim} />
}
