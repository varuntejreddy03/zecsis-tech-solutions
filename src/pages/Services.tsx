import { useEffect } from "react"
import { Link } from "react-router-dom"
import {
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  LifeBuoy,
  Network,
  Palette,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import { CtaBand } from "../components/CtaBand"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { ServiceDiagram } from "../components/ServiceDiagram"
import { BlurFade } from "../components/ui/blur-fade"
import { SERVICE_DETAILS, type ServiceName } from "../lib/site"

/*
 * Services `/services` — index hero ("Five services. One team."),
 * sticky sub-nav (horizontal scroll chips on mobile) linking to each
 * service section anchor, then five full sections: what it is, what's
 * included (checklist), who it's for, what happens first. IT Support
 * & AMC first and LONGEST, with a clearly-labelled illustrative
 * "system status" panel (pure CSS/SVG, labelled as an example — never
 * presented as a real client dashboard). CTA at the end.
 * PROPOSED COPY — owner to confirm. No prices, clients, stats or
 * guarantees are claimed — none were supplied.
 */

const SERVICE_ICONS: Record<ServiceName, LucideIcon> = {
  "IT Support & AMC": LifeBuoy,
  "Networking & Servers": Network,
  "Web Design": Palette,
  Cybersecurity: ShieldCheck,
  Freelancing: Briefcase,
}

/** Illustrative example only — NOT a real client dashboard. */
const STATUS_EXAMPLE = [
  { label: "Computers", detail: "Office PCs and laptops", status: "Working" },
  { label: "Wi-Fi", detail: "Office network", status: "Working" },
  { label: "Server", detail: "Files and shared drives", status: "Working" },
  { label: "Backups", detail: "Daily backup check", status: "Working" },
  { label: "Security", detail: "Firewall and antivirus", status: "Working" },
]

function SystemStatusPanel() {
  return (
    <figure className="rounded-2xl border border-cream-300 bg-cream-50 p-6 sm:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-display text-2xl font-semibold">
          System status — example
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-pine-800 px-3 py-1 text-sm font-semibold text-cream-100">
          <CheckCircle2 className="size-4 text-gold-400" aria-hidden="true" />
          All systems normal
        </span>
      </figcaption>
      <p className="mt-2 text-sm text-pine-600">
        An illustration of what regular checks look like — this is an
        example, not a real client dashboard and not live data.
      </p>
      <ul className="mt-6 space-y-3">
        {STATUS_EXAMPLE.map((row) => (
          <li
            key={row.label}
            className="flex items-center gap-3 rounded-xl border border-cream-300 bg-cream-100 px-4 py-3"
          >
            <CheckCircle2 className="size-5 shrink-0 text-pine-600" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-pine-900">{row.label}</span>
              <span className="block text-sm text-pine-600">{row.detail}</span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-pine-700">
              {row.status}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-16 shrink-0 overflow-hidden rounded-full bg-cream-300 sm:w-24"
            >
              <span className="block h-full w-full rounded-full bg-pine-500" />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default function Services() {
  useEffect(() => {
    document.title = "Services — Zecsis Tech Solutions"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "Five services, one team: IT Support & AMC, Networking & Servers, Web Design, Cybersecurity and Freelancing from Zecsis Tech Solutions.",
      )
    }
  }, [])

  return (
    <>
      {/* Index hero — shorter network band */}
      <section aria-label="Services" className="relative overflow-hidden bg-pine-800">
        <NetworkCanvas
          variant="services"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-16 sm:pt-28 sm:pb-20">
          <p className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
            Services
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-[44px] leading-[0.95] font-semibold tracking-[-0.03em] text-cream-100 sm:text-6xl lg:text-7xl">
            Five services. <em className="text-gold-400 italic">One team.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pine-100">
            Pick one service or hand us the whole lot — either way, you deal
            with the same people.
          </p>
        </div>
      </section>

      {/* Sticky sub-nav — horizontal scroll chips on mobile */}
      <nav
        aria-label="Services"
        className="sticky top-16 z-30 border-b border-gold-500/40 bg-cream-100/95 backdrop-blur"
      >
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3">
          {SERVICE_DETAILS.map((service) => (
            <li key={service.anchor} className="shrink-0">
              <a
                href={`#${service.anchor}`}
                className="inline-flex min-h-11 items-center rounded-full border border-pine-800/30 px-4 py-2 text-sm font-semibold whitespace-nowrap text-pine-800 hover:border-pine-800 hover:bg-cream-200"
              >
                {service.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Five full service sections */}
      <div className="mx-auto max-w-7xl px-6">
        {SERVICE_DETAILS.map((service, i) => {
          const Icon = SERVICE_ICONS[service.name]
          const isFirst = i === 0
          return (
            <section
              key={service.anchor}
              id={service.anchor}
              aria-label={service.name}
              className="scroll-mt-32 border-b border-gold-500/40 py-16 sm:py-24"
            >
              <BlurFade>
                <SectionHeading
                  number={String(i + 1).padStart(2, "0")}
                  eyebrow={service.name}
                  title={service.headline}
                  tone="cream"
                />
              </BlurFade>

              <div className="mt-8 grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <BlurFade>
                    <h3 className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
                      What it is
                    </h3>
                    <p className="mt-3 max-w-prose text-lg text-pine-700">
                      {service.description}
                    </p>

                    <h3 className="mt-10 text-sm font-semibold tracking-widest text-pine-600 uppercase">
                      What&apos;s included
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-pine-700">
                          <Check className="mt-0.5 size-5 shrink-0 text-pine-600" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </BlurFade>
                </div>

                <div className="lg:col-span-5">
                  <BlurFade delay={0.06}>
                    <div className="rounded-2xl border border-cream-300 bg-cream-50 p-6">
                      <span className="inline-flex size-11 items-center justify-center rounded-full border border-gold-500/50 bg-cream-100">
                        <Icon className="size-5 text-pine-800" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-sm font-semibold tracking-widest text-pine-600 uppercase">
                        Who it&apos;s for
                      </h3>
                      <p className="mt-2 text-pine-700">{service.whoFor}</p>
                      <h3 className="mt-6 text-sm font-semibold tracking-widest text-pine-600 uppercase">
                        What happens first
                      </h3>
                      <p className="mt-2 text-pine-700">{service.firstStep}</p>
                    </div>
                  </BlurFade>
                </div>
              </div>

              <div className="mt-10">
                <ServiceDiagram service={service.name} />
              </div>

              {isFirst && (
                <div className="mt-10">
                  <SystemStatusPanel />
                </div>
              )}

              <p className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-pine-800 hover:underline hover:underline-offset-4"
                >
                  Talk about {service.name}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </p>
            </section>
          )
        })}
      </div>

      <CtaBand />
    </>
  )
}
