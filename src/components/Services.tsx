import {
  ArrowRight,
  Briefcase,
  Check,
  LifeBuoy,
  Network,
  Palette,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import { cn } from "../lib/utils"
import { BlurFade } from "./ui/blur-fade"
import { MagicCard } from "./ui/magic-card"

/**
 * Services — bento grid: one LARGE tile (IT Support & AMC) + four
 * smaller tiles. Copy is the proposed copy from brief §4, used verbatim
 * except for two small improvements noted below.
 *
 * Wording changes from the brief (meaning kept):
 * - Freelancing headline: brief said "without the agency price" — kept.
 * - Web Design bullets: "content and launch handled for you" — kept.
 * No other wording was changed.
 *
 * W3: each tile is a MagicCard (gold radial glow follows the pointer,
 * tile lifts 4px on hover) inside a BlurFade reveal. Layout, icons and
 * copy are untouched.
 */
type Service = {
  name: string
  icon: LucideIcon
  headline: string
  description: string
  bullets: string[]
  large?: boolean
}

const SERVICES: Service[] = [
  {
    name: "IT Support & AMC",
    icon: LifeBuoy,
    headline: "Your systems, looked after before they break.",
    description:
      "Ongoing support and annual maintenance contracts that keep your office running day to day.",
    bullets: [
      "Annual maintenance contracts for offices",
      "Remote + on-site support",
      "One point of contact for all your IT",
    ],
    large: true,
  },
  {
    name: "Networking & Servers",
    icon: Network,
    headline: "Fast, secure networks that just stay up.",
    description:
      "Office networks and servers designed, installed and maintained properly.",
    bullets: [
      "Office LAN/Wi-Fi design and setup",
      "Server installation and maintenance",
      "Structured cabling and secure remote access",
    ],
  },
  {
    name: "Web Design",
    icon: Palette,
    headline: "Websites that look premium and bring in enquiries.",
    description:
      "Modern business websites that load fast, look the part, and turn visitors into calls.",
    bullets: [
      "Modern, mobile-first business websites",
      "Fast loading and Google-friendly",
      "Content and launch handled for you",
    ],
  },
  {
    name: "Cybersecurity",
    icon: ShieldCheck,
    headline: "Practical protection for a small business budget.",
    description:
      "Sensible security basics that protect your business without enterprise complexity.",
    bullets: [
      "Firewall, antivirus and endpoint protection",
      "Data backup and recovery planning",
      "Staff awareness basics (phishing, passwords)",
    ],
  },
  {
    name: "Freelancing",
    icon: Briefcase,
    headline: "Senior hands on your project, without the agency price.",
    description:
      "Flexible, project-based help from the person actually doing the work.",
    bullets: [
      "Flexible project-based engagement",
      "Design, development and automation work",
      "Direct communication with the person doing the work",
    ],
  },
]

export function Services() {
  return (
    <section id="services" aria-label="Services" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <BlurFade>
        <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
          What we do
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Five services. <em className="text-gold-500 italic">One team.</em>
        </h2>
      </BlurFade>
      <BlurFade delay={0.1}>
        <p className="mt-4 max-w-2xl text-lg text-pine-700">
          Pick one service or hand us the whole lot — either way, you deal
          with the same people.
        </p>
      </BlurFade>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => (
          <li
            key={service.name}
            className={cn(service.large && "sm:col-span-2 lg:col-span-2")}
          >
            <BlurFade delay={i * 0.06} className="h-full">
              <MagicCard
                gradientColor="#c89b3c"
                gradientOpacity={0.16}
                gradientFrom="#c89b3c"
                gradientTo="#2f7760"
                className="h-full transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-full flex-col p-6 sm:p-7">
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-gold-500/50 bg-cream-100">
                    <service.icon className="size-5 text-pine-800" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-sm font-semibold tracking-widest text-pine-600 uppercase">
                    {service.name}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{service.headline}</h3>
                  <p className="mt-2 text-pine-700">{service.description}</p>
                  <ul className="mt-4 space-y-2">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-pine-700">
                        <Check className="mt-0.5 size-5 shrink-0 text-pine-600" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-auto inline-flex min-h-11 items-center gap-1 pt-5 font-semibold text-pine-800 hover:text-pine-600 hover:underline hover:underline-offset-4"
                  >
                    Talk about {service.name}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </MagicCard>
            </BlurFade>
          </li>
        ))}
      </ul>
    </section>
  )
}
