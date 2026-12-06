/**
 * W3 — NetworkSvg: the Z-globe redrawn as reusable static SVG
 * node-constellation line art (redesign §4 "Imagery without photos").
 *
 * This is also the single source of truth for the network layouts:
 * `NETWORK_LAYOUTS` (one layout per page variant) is imported by
 * NetworkCanvas so the live canvas and the static fallback draw the
 * exact same constellation. All coordinates live in a 1000 × 620
 * space; the SVG scales with `preserveAspectRatio="xMidYMid slice"`.
 *
 * Tinting: `tone="dark"` (gold lines, cream labels — for pine fields)
 * or `tone="light"` (pine lines — for cream pages). `className` can
 * also drive colour via `text-*` utilities if a page needs a custom
 * tint, but `tone` is the intended API.
 */

export type NetworkVariant =
  | "home"
  | "services"
  | "about"
  | "process"
  | "contact"

export type NetworkNode = {
  /** x in the 1000-wide layout space */
  x: number
  /** y in the 620-tall layout space */
  y: number
  /** label drawn under the node (when showLabels) */
  label?: string
  /** number drawn inside the node (process steps) */
  number?: string
  /** hub = large Z/phone node; node = standard; small = filler dot */
  kind?: "hub" | "node" | "small"
  /** hub icon — only meaningful on kind: "hub" */
  hubIcon?: "z" | "phone"
}

export type NetworkLayout = {
  nodes: NetworkNode[]
  /** edges as [fromIndex, toIndex] pairs into `nodes` */
  edges: Array<[number, number]>
}

export const NETWORK_LAYOUTS: Record<NetworkVariant, NetworkLayout> = {
  /** Home: all five services around the Z hub, plus constellation fillers.
   * The hub sits right of the headline block (x 810) so the badge never
   * lands on the headline glyphs; the orbit was dropped — it crossed
   * the whole text zone. */
  home: {
    nodes: [
      { x: 810, y: 290, label: "One team", kind: "hub", hubIcon: "z" },
      { x: 170, y: 150, label: "IT Support" },
      { x: 330, y: 90, label: "Networking" },
      { x: 680, y: 90, label: "Web Design" },
      { x: 840, y: 160, label: "Cybersecurity" },
      { x: 500, y: 530, label: "Freelancing" },
      { x: 110, y: 420, kind: "small" },
      { x: 890, y: 430, kind: "small" },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 6],
      [4, 7],
      [2, 3],
    ],
  },
  /** Services: one hub per service, chained, each with a satellite. */
  services: {
    nodes: [
      { x: 130, y: 250, label: "IT Support" },
      { x: 315, y: 190, label: "Networking" },
      { x: 500, y: 270, label: "Web Design" },
      { x: 685, y: 190, label: "Cybersecurity" },
      { x: 870, y: 250, label: "Freelancing" },
      { x: 130, y: 430, kind: "small" },
      { x: 315, y: 380, kind: "small" },
      { x: 500, y: 450, kind: "small" },
      { x: 685, y: 380, kind: "small" },
      { x: 870, y: 430, kind: "small" },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 5],
      [1, 6],
      [2, 7],
      [3, 8],
      [4, 9],
    ],
  },
  /** About: a single line connecting two nodes — you, and Zecsis.
   * Hub sits right of the headline block (x 860) so the badge never
   * lands on the headline glyphs — on mobile its ring stays off the
   * visible slice entirely. */
  about: {
    nodes: [
      { x: 280, y: 310, label: "Your business" },
      { x: 860, y: 310, label: "Zecsis", kind: "hub", hubIcon: "z" },
    ],
    edges: [[0, 1]],
  },
  /** Process: a path through four numbered nodes. */
  process: {
    nodes: [
      { x: 140, y: 430, label: "Assess", number: "1" },
      { x: 380, y: 210, label: "Plan", number: "2" },
      { x: 620, y: 430, label: "Deploy", number: "3" },
      { x: 860, y: 210, label: "Support", number: "4" },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  /** Contact: four channels converging on one phone.
   * Hub sits right of the headline block (x 860) so the phone badge
   * never lands on the headline glyphs — on mobile its ring stays
   * off the visible slice entirely. */
  contact: {
    nodes: [
      { x: 860, y: 310, label: "Talk to us", kind: "hub", hubIcon: "phone" },
      { x: 170, y: 130, label: "Call" },
      { x: 830, y: 130, label: "WhatsApp" },
      { x: 170, y: 490, label: "Email" },
      { x: 830, y: 490, label: "Enquiry form" },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
}

const PALETTES = {
  dark: {
    line: "rgba(200, 155, 60, 0.30)",
    nodeStroke: "#c89b3c",
    nodeFill: "#0e3b2e",
    smallFill: "#c89b3c",
    hubFill: "#0e3b2e",
    hubRing: "#e3c078",
    hubGlyph: "#e3c078",
    label: "rgba(251, 247, 238, 0.8)",
  },
  light: {
    line: "rgba(14, 59, 46, 0.25)",
    nodeStroke: "#a67c2e",
    nodeFill: "#fbf7ee",
    smallFill: "#c89b3c",
    hubFill: "#fbf7ee",
    hubRing: "#c89b3c",
    hubGlyph: "#a67c2e",
    label: "rgba(14, 59, 46, 0.75)",
  },
} as const

export type NetworkSvgProps = {
  variant: NetworkVariant
  className?: string
  /** "dark" for pine fields (default), "light" for cream pages. */
  tone?: "dark" | "light"
  /** draw the node labels under each node (default true) */
  showLabels?: boolean
  /** accessible name for the illustration */
  label?: string
}

const VARIANT_LABELS: Record<NetworkVariant, string> = {
  home: "Network of the five Zecsis services connected to one team",
  services: "Five service hubs linked in one network",
  about: "One line connecting your business to Zecsis",
  process: "A path through four steps: Assess, Plan, Deploy, Support",
  contact: "Call, WhatsApp, email and the enquiry form converging on one phone",
}

/**
 * Static SVG node constellation. Used where the live canvas is off
 * (mobile, reduced motion) and as a decorative background anywhere a
 * page wants the motif without animation.
 */
export function NetworkSvg({
  variant,
  className,
  tone = "dark",
  showLabels = true,
  label,
}: NetworkSvgProps) {
  const layout = NETWORK_LAYOUTS[variant]
  const p = PALETTES[tone]

  return (
    <svg
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label ?? VARIANT_LABELS[variant]}
      className={className}
      viewBox="0 0 1000 620"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {layout.edges.map(([a, b], i) => (
        <line
          key={`e${i}`}
          x1={layout.nodes[a].x}
          y1={layout.nodes[a].y}
          x2={layout.nodes[b].x}
          y2={layout.nodes[b].y}
          stroke={p.line}
          strokeWidth={1.5}
        />
      ))}

      {layout.nodes.map((node, i) => {
        if (node.kind === "hub") {
          return (
            <g key={`n${i}`}>
              <circle
                cx={node.x}
                cy={node.y}
                r={34}
                stroke={p.hubRing}
                strokeWidth={1}
                strokeDasharray="2 5"
                opacity={0.7}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={26}
                fill={p.hubFill}
                stroke={p.hubRing}
                strokeWidth={1.5}
              />
              {node.hubIcon === "phone" ? (
                <g
                  stroke={p.hubGlyph}
                  strokeWidth={5}
                  strokeLinecap="round"
                  fill="none"
                >
                  {/* Stylised handset: thick arc + ear/mouth pieces. */}
                  <path d="M -11 3 A 15 15 0 0 1 12 -3" transform={`translate(${node.x} ${node.y})`} />
                  <circle cx={node.x - 11} cy={node.y + 3} r={3.5} fill={p.hubGlyph} stroke="none" />
                  <circle cx={node.x + 12} cy={node.y - 3} r={3.5} fill={p.hubGlyph} stroke="none" />
                </g>
              ) : (
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="'Fraunces Variable', Georgia, serif"
                  fontWeight={600}
                  fontSize={28}
                  fill={p.hubGlyph}
                >
                  Z
                </text>
              )}
              {showLabels && node.label && (
                <text
                  x={node.x}
                  y={node.y + 52}
                  textAnchor="middle"
                  fontFamily="'Inter Variable', sans-serif"
                  fontWeight={600}
                  fontSize={13}
                  fill={p.label}
                >
                  {node.label}
                </text>
              )}
            </g>
          )
        }

        if (node.kind === "small") {
          return (
            <circle
              key={`n${i}`}
              cx={node.x}
              cy={node.y}
              r={4}
              fill={p.smallFill}
              opacity={0.85}
            />
          )
        }

        return (
          <g key={`n${i}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.number ? 20 : 8}
              fill={p.nodeFill}
              stroke={p.nodeStroke}
              strokeWidth={1.5}
            />
            {node.number && (
              <text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="'Fraunces Variable', Georgia, serif"
                fontWeight={600}
                fontSize={17}
                fill={p.hubGlyph}
              >
                {node.number}
              </text>
            )}
            {showLabels && node.label && (
              <text
                x={node.x}
                y={node.y + (node.number ? 38 : 26)}
                textAnchor="middle"
                fontFamily="'Inter Variable', sans-serif"
                fontWeight={600}
                fontSize={13}
                fill={p.label}
              >
                {node.label}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
