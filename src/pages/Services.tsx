import { useEffect, useRef, useState } from "react"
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
import { cn } from "../lib/utils"

/*
 * Services `/services` — index hero ("Five services. One team."),
 * sticky sub-nav (horizontal scroll chips on mobile) linking to each
 * service section anchor, then five full sections: what it is, what's
 * included (checklist), who it's for, what happens first. IT Support
 * & AMC first and LONGEST, with a clearly-labelled illustrative
 * "system status" panel (labelled as an example — never presented as
 * a real client dashboard). CTA at the end.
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

/**
 * Illustrative example only — NOT a real client dashboard and not
 * live data. Five identical "Working" rows said nothing, so the panel
 * is one status pill plus the one line naming what was checked.
 */
function SystemStatusPanel() {
  return (
    <figure className="rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-display text-2xl font-semibold">
          System status (example)
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-pine-800 px-3 py-1 text-sm font-semibold text-cream-100">
          <CheckCircle2 className="size-4 text-gold-400" aria-hidden="true" />
          All systems normal
        </span>
      </figcaption>
      <p className="mt-2 text-sm text-pine-600">
        Computers, Wi-Fi, server, backups and security, checked daily.
        An example, not live data.
      </p>
    </figure>
  )
}

export default function Services() {
  const [activeAnchor, setActiveAnchor] = useState(SERVICE_DETAILS[0].anchor)
  const chipListRef = useRef<HTMLUListElement | null>(null)

  useEffect(() => {
    const list = chipListRef.current
    if (!list) return
    const activeChip = list.querySelector<HTMLElement>(
      `a[href="#${activeAnchor}"]`,
    )
    if (!activeChip) return
    const targetLeft =
      activeChip.offsetLeft - list.clientWidth / 2 + activeChip.clientWidth / 2
    list.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    })
  }, [activeAnchor])

  useEffect(() => {
    document.title = "Services | Zecsis Tech Solutions"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "Five services, one team: IT Support & AMC, Networking & Servers, Web Design, Cybersecurity and Freelancing from Zecsis Tech Solutions.",
      )
    }
  }, [])

  // Scroll-spy: the chip for the section in view gets the pine fill
  // and aria-current. Same IntersectionObserver pattern as CallBar.
  useEffect(() => {
    const sections = SERVICE_DETAILS.map((s) =>
      document.getElementById(s.anchor),
    ).filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveAnchor(entry.target.id)
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Index hero — deep pine split with studio infrastructure artwork */}
      <section aria-label="Services" className="relative overflow-hidden bg-pine-900">
        <NetworkCanvas
          variant="services"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-14 sm:pt-36 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="text-sm text-pine-200">
                <Link to="/" className="hover:text-cream-100 hover:underline underline-offset-4">
                  Home
                </Link>
                <span aria-hidden="true" className="mx-2 text-pine-400">/</span>
                <span className="text-cream-100">Services</span>
              </nav>
              <h1 className="mt-5 max-w-3xl font-display text-[38px] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-5xl lg:text-[56px]">
                Five services. One{" "}
                <em className="text-gold-400 italic">team.</em>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-pine-100 sm:text-lg">
                Use one service on its own, or hand us the whole lot. Either way,
                you deal with one team.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-gold-500/30">
                <img
                  src="/images/services-shield.webp"
                  alt="Emerald modular infrastructure blocks and brushed gold security prism"
                  width={1100}
                  height={825}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky sub-nav — top-0 with pt-[86px] covers scrolled content behind the floating header pill */}
      <nav
        aria-label="Services"
        className="sticky top-0 z-30 border-b border-gold-500/40 bg-cream-100/95 pt-[84px] backdrop-blur-md sm:pt-[90px]"
      >
        <ul
          ref={chipListRef}
          className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-2.5"
        >
          {SERVICE_DETAILS.map((service) => {
            const active = service.anchor === activeAnchor
            return (
              <li key={service.anchor} className="shrink-0">
                <a
                  href={`#${service.anchor}`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap",
                    active
                      ? "border-pine-800 bg-pine-800 text-cream-100"
                      : "border-pine-800/30 text-pine-800 hover:border-pine-800 hover:bg-cream-200",
                  )}
                >
                  {service.name}
                </a>
              </li>
            )
          })}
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
              className="scroll-mt-36 border-b border-gold-500/40 py-12 sm:py-16"
            >
              <BlurFade>
                <SectionHeading
                  number={String(i + 1).padStart(2, "0")}
                  railLabel={service.name}
                  title={service.headline}
                  tone="cream"
                />
              </BlurFade>

              <div className="mt-8 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <BlurFade>
                    <h3 className="text-sm font-semibold text-pine-800">
                      What it is
                    </h3>
                    <p className="mt-2.5 max-w-prose text-base leading-relaxed text-pine-700">
                      {service.description}
                    </p>

                    <h3 className="mt-7 text-sm font-semibold text-pine-800">
                      What&apos;s included
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[15px] text-pine-700">
                          <Check className="mt-0.5 size-4 shrink-0 text-pine-600" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-7 grid gap-6 border-t border-gold-500/40 pt-5 sm:grid-cols-2">
                      <div>
                        <dt className="flex items-center gap-2 text-sm font-semibold text-pine-800">
                          <Icon className="size-[18px] shrink-0 text-pine-800" aria-hidden="true" />
                          Who it&apos;s for
                        </dt>
                        <dd className="mt-2 text-[15px] text-pine-700">{service.whoFor}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold text-pine-800">
                          What happens first
                        </dt>
                        <dd className="mt-2 text-[15px] text-pine-700">{service.firstStep}</dd>
                      </div>
                    </dl>
                  </BlurFade>
                </div>

                <div className="lg:col-span-5">
                  <BlurFade delay={0.06} className="space-y-5">
                    <div className="rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300">
                      <ServiceDiagram service={service.name} />
                    </div>
                    {isFirst && <SystemStatusPanel />}
                  </BlurFade>
                </div>
              </div>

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
