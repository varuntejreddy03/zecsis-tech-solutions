import { useEffect, useRef, useState } from "react"
import {
  NETWORK_LAYOUTS,
  type NetworkVariant,
} from "../lib/network-layouts"
import { NetworkSvg } from "./NetworkSvg"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"

/**
 * W3 — NetworkCanvas: the live network, unboxed (redesign §4).
 * A canvas node-network (nodes + gold beams reacting subtly to the
 * pointer, the Z mark as the hub) that works as a full-bleed
 * background on a dark pine field. The constellation is the same
 * layout NetworkSvg draws — one redrawn per page via `variant`:
 * home = all five services; services = one hub per service; about =
 * a single line connecting two nodes; process = a path through four
 * nodes; contact = nodes converging on one phone.
 *
 * Hard rules (brief §4 + BRIEF.md §3):
 * - Below 640px and under `prefers-reduced-motion` this renders the
 *   STATIC NetworkSvg instead — no dead box, no animation.
 * - The animation loop runs ONLY while the element is in view and the
 *   tab is visible; it pauses on `visibilitychange` / scroll-out.
 * - Cheap by construction: ~10 nodes, straight gold lines, one pulse
 *   dot per edge, transforms/opacity only — no layout work, no
 *   shadowBlur, DPR capped at 2.
 */

export type NetworkCanvasProps = {
  variant: NetworkVariant
  className?: string
}

const LAYOUT_W = 1000
const LAYOUT_H = 620
const POINTER_RADIUS = 150
const POINTER_PUSH = 14

/**
 * Scrim behind the hero text: pine, strong on the left where the
 * headline sits, fading right so the network still shows. This is
 * what keeps the (dimmed) network from competing with the text at
 * every width — the headline wraps full-width on mobile, so the
 * scrim has to hold across the whole hero, not just the left half.
 * Rendered inside the network wrapper, below the page's `relative`
 * text container.
 */
/**
 * Scrim behind the hero text: strong on the left where the headline sits,
 * opening cleanly on the right on desktop so the network constellation
 * reads clearly without ever competing with the copy.
 */
const HERO_SCRIM_CLASS =
  "pointer-events-none absolute inset-0 bg-[rgba(14,59,46,0.82)] sm:bg-[linear-gradient(96deg,rgba(14,59,46,0.96)_0%,rgba(14,59,46,0.88)_44%,rgba(14,59,46,0.42)_68%,rgba(14,59,46,0.08)_100%)]"

type LiveNode = {
  baseX: number
  baseY: number
  x: number
  y: number
  phase: number
  speed: number
}

function layoutToCss(
  layoutX: number,
  layoutY: number,
  w: number,
  h: number,
): { x: number; y: number } {
  return { x: (layoutX / LAYOUT_W) * w, y: (layoutY / LAYOUT_H) * h }
}

function LiveNetwork({ variant, className }: NetworkCanvasProps) {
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

      // Pointer glow (gold, transform/opacity only).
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

      // Node drift + gentle pointer repulsion (lerped, no re-render).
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
            const push =
              (1 - dist / POINTER_RADIUS) * POINTER_PUSH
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
        ctx.strokeStyle = "rgba(200, 155, 60, 0.28)"
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(na.x, na.y)
        ctx.lineTo(nb.x, nb.y)
        ctx.stroke()

        pulsesRef.current[i] =
          (pulsesRef.current[i] + dt * 0.12) % 1
        const p = pulsesRef.current[i]
        const px = na.x + (nb.x - na.x) * p
        const py = na.y + (nb.y - na.y) * p
        ctx.fillStyle = "rgba(227, 192, 120, 0.24)"
        ctx.beginPath()
        ctx.arc(px, py, 6, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "#e3c078"
        ctx.beginPath()
        ctx.arc(px, py, 2.4, 0, Math.PI * 2)
        ctx.fill()
      })

      // Nodes and hub. No labels here — keeping the constellation pure
      // line art with subtle orbital geometry on the right of the hero.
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
          ctx.strokeStyle = "rgba(227, 192, 120, 0.24)"
          ctx.lineWidth = 1
          ctx.setLineDash([2, 6])
          ctx.beginPath()
          ctx.arc(n.x, n.y, 58, 0, Math.PI * 2)
          ctx.stroke()
          ctx.strokeStyle = "rgba(227, 192, 120, 0.55)"
          ctx.setLineDash([2, 5])
          ctx.beginPath()
          ctx.arc(n.x, n.y, 38, 0, Math.PI * 2)
          ctx.stroke()
          ctx.setLineDash([])
          ctx.fillStyle = "#0e3b2e"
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
            ctx.font = "600 26px 'Fraunces Variable', Georgia, serif"
            ctx.textAlign = "center"
            ctx.textBaseline = "middle"
            ctx.fillText("Z", n.x, n.y + 1)
          }
        } else {
          const r = node.number ? 19 : 8
          ctx.fillStyle = "#0e3b2e"
          ctx.strokeStyle = "#c89b3c"
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          if (node.number) {
            ctx.fillStyle = "#e3c078"
            ctx.font = "600 15px 'Fraunces Variable', Georgia, serif"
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
    // Re-run only when the visibility gates or variant change; the
    // loop itself reads refs, so no per-frame state is involved.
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
      <div aria-hidden="true" className={HERO_SCRIM_CLASS} />
    </div>
  )
}

const VARIANT_LABELS: Record<NetworkVariant, string> = {
  home: "Live network of the five Zecsis services connected to one team",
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
 * Designed for dark pine fields.
 */
export function NetworkCanvas({ variant, className }: NetworkCanvasProps) {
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
        <div aria-hidden="true" className={HERO_SCRIM_CLASS} />
      </div>
    )
  }

  return <LiveNetwork variant={variant} className={className} />
}
