import {
  NETWORK_LAYOUTS,
  type NetworkVariant,
} from "../lib/network-layouts"

/**
 * NetworkSvg: the Z-globe redrawn as reusable static SVG
 * node-constellation line art ("Imagery without photos").
 *
 * Uses `NETWORK_LAYOUTS` from `src/lib/network-layouts.ts` so the live
 * canvas and the static fallback draw the exact same constellation.
 */

const PALETTES = {
  dark: {
    line: "rgba(200, 155, 60, 0.34)",
    nodeStroke: "#c89b3c",
    nodeFill: "#0e3b2e",
    smallFill: "#c89b3c",
    hubFill: "#0e3b2e",
    hubRing: "#e3c078",
    hubGlyph: "#e3c078",
    label: "rgba(251, 247, 238, 0.85)",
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
                r={52}
                stroke={p.hubRing}
                strokeWidth={1}
                strokeDasharray="2 6"
                opacity={0.45}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={36}
                stroke={p.hubRing}
                strokeWidth={1}
                strokeDasharray="2 5"
                opacity={0.75}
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
                  <path
                    d="M -11 3 A 15 15 0 0 1 12 -3"
                    transform={`translate(${node.x} ${node.y})`}
                  />
                  <circle
                    cx={node.x - 11}
                    cy={node.y + 3}
                    r={3.5}
                    fill={p.hubGlyph}
                    stroke="none"
                  />
                  <circle
                    cx={node.x + 12}
                    cy={node.y - 3}
                    r={3.5}
                    fill={p.hubGlyph}
                    stroke="none"
                  />
                </g>
              ) : (
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="'Instrument Sans Variable', ui-sans-serif, sans-serif"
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
                fontFamily="'Instrument Sans Variable', ui-sans-serif, sans-serif"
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
