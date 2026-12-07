import type { ServiceName } from "../lib/site"

/**
 * W3 — ServiceDiagram: per-service "network diagram" (redesign §4,
 * "Imagery without photos"). Pure SVG: a central hub (what the
 * service looks after, as one thing) with satellite nodes labelled
 * with the actual things we look after — computers, Wi-Fi, server,
 * website, backups. No fake data, no invented numbers, no client
 * names: every label is a generic noun from the service's own
 * description (BRIEF.md §4).
 *
 * Mobile: the SVG is replaced by a vertical node list (same labels,
 * gold dots on a connecting line) — the diagram simplifies instead
 * of shrinking to unreadable text.
 */

type DiagramNode = { label: string; x: number; y: number }

type Diagram = {
  hub: string
  nodes: DiagramNode[]
}

const DIAGRAMS: Record<ServiceName, Diagram> = {
  "IT Support & AMC": {
    hub: "Your office",
    nodes: [
      { label: "Computers", x: 95, y: 85 },
      { label: "Laptops", x: 280, y: 60 },
      { label: "Printers", x: 465, y: 85 },
      { label: "Wi-Fi", x: 110, y: 285 },
      { label: "Backups", x: 450, y: 285 },
    ],
  },
  "Networking & Servers": {
    hub: "Your network",
    nodes: [
      { label: "Router", x: 95, y: 85 },
      { label: "Switch", x: 280, y: 60 },
      { label: "Wi-Fi points", x: 465, y: 85 },
      { label: "Server", x: 110, y: 285 },
      { label: "Remote access", x: 450, y: 285 },
    ],
  },
  "Web Design & Development": {
    hub: "Your website",
    nodes: [
      { label: "Homepage", x: 95, y: 85 },
      { label: "Mobile", x: 280, y: 60 },
      { label: "Search (SEO)", x: 465, y: 85 },
      { label: "Enquiries", x: 110, y: 285 },
      { label: "Hosting", x: 450, y: 285 },
    ],
  },
  Cybersecurity: {
    hub: "Protected",
    nodes: [
      { label: "Firewall", x: 95, y: 85 },
      { label: "Antivirus", x: 280, y: 60 },
      { label: "Backups", x: 465, y: 85 },
      { label: "Passwords", x: 110, y: 285 },
      { label: "Staff awareness", x: 450, y: 285 },
    ],
  },
  "Freelancing & IT Consulting": {
    hub: "Your project",
    nodes: [
      { label: "Design", x: 95, y: 85 },
      { label: "Development", x: 280, y: 60 },
      { label: "Automation", x: 465, y: 85 },
      { label: "Launch", x: 110, y: 285 },
      { label: "Support", x: 450, y: 285 },
    ],
  },
}

export type ServiceDiagramProps = {
  service: ServiceName
}

export function ServiceDiagram({ service }: ServiceDiagramProps) {
  const diagram = DIAGRAMS[service]
  const label = `${service}: what we look after: ${diagram.nodes
    .map((n) => n.label)
    .join(", ")}`

  return (
    <figure className="w-full">
      {/* Desktop/tablet: SVG node diagram. */}
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 560 360"
        className="hidden w-full max-w-[560px] sm:block"
        fill="none"
      >
        {diagram.nodes.map((node) => (
          <line
            key={node.label}
            x1={280}
            y1={180}
            x2={node.x}
            y2={node.y}
            stroke="#c89b3c"
            strokeOpacity={0.5}
            strokeWidth={1.5}
          />
        ))}

        {diagram.nodes.map((node) => (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy={node.y}
              r={26}
              fill="#fbf7ee"
              stroke="#c89b3c"
              strokeWidth={1.5}
            />
            <circle cx={node.x} cy={node.y} r={4} fill="#c89b3c" />
            <text
              x={node.x}
              y={node.y + 44}
              textAnchor="middle"
              fontFamily="'Inter Variable', sans-serif"
              fontWeight={600}
              fontSize={13.5}
              fill="#1a4d3f"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Hub — the thing the service looks after, as one. */}
        <circle
          cx={280}
          cy={180}
          r={44}
          fill="#0e3b2e"
          stroke="#c89b3c"
          strokeWidth={1.5}
        />
        <text
          x={280}
          y={180}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="'DM Sans Variable', ui-sans-serif, sans-serif"
          fontWeight={600}
          fontSize={28}
          fill="#e3c078"
        >
          Z
        </text>
        <text
          x={280}
          y={248}
          textAnchor="middle"
          fontFamily="'Inter Variable', sans-serif"
          fontWeight={600}
          fontSize={13.5}
          fill="#1a4d3f"
        >
          {diagram.hub}
        </text>
      </svg>

      {/* Mobile: vertical node list — same labels, no tiny text. */}
      <ul
        aria-label={label}
        className="relative ml-1 space-y-4 border-l border-gold-500/40 pl-6 sm:hidden"
      >
        <li className="relative">
          <span
            aria-hidden="true"
            className="absolute top-1/2 -left-[29px] size-2.5 -translate-y-1/2 rotate-45 bg-gold-500"
          />
          <span className="font-display text-lg font-semibold text-pine-900">
            {diagram.hub}
          </span>
        </li>
        {diagram.nodes.map((node) => (
          <li key={node.label} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1/2 -left-[28px] size-2 -translate-y-1/2 rounded-full border border-gold-600 bg-cream-50"
            />
            <span className="text-[15px] font-medium text-pine-700">
              {node.label}
            </span>
          </li>
        ))}
      </ul>

      <figcaption className="mt-4 text-[13px] text-pine-600">
        Illustrative diagram: what {service} covers.
      </figcaption>
    </figure>
  )
}
