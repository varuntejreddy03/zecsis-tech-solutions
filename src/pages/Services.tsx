import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowDown, ArrowRight, Check, CheckCircle2, Phone } from "lucide-react"
import { CtaBand } from "../components/CtaBand"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { ServiceDiagram } from "../components/ServiceDiagram"
import { ShowcaseImage } from "../components/ShowcaseImage"
import { BlurFade } from "../components/ui/blur-fade"
import { SERVICE_THEMES } from "../lib/service-themes"
import { PHONE_DISPLAY, PHONE_TEL, SERVICE_DETAILS } from "../lib/site"
import { cn } from "../lib/utils"

/**
 * Illustrative example only — NOT a real client dashboard and not
 * live data.
 */
function SystemStatusPanel() {
  return (
    <figure className="rounded-2xl bg-cream-50 p-5 shadow-sm ring-1 ring-cream-300 sm:p-6">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display text-lg font-semibold text-pine-900">
          System status (example)
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-pine-800 px-3 py-1 text-xs font-semibold text-cream-100">
          <CheckCircle2 className="size-3.5 text-gold-400" aria-hidden="true" />
          All systems normal
        </span>
      </figcaption>
      <p className="mt-2 text-sm text-pine-600">
        Computers, Wi-Fi, server, backups and security, checked daily. An
        example, not live data.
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
        "Five services, one team: IT Support & AMC, Networking & Servers, Web Design & Development, Cybersecurity and Freelancing & IT Consulting from Zecsis Tech Solutions.",
      )
    }
  }, [])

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
      {/* Hero split: copy + CTAs on left, real office photography on right */}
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
                <span className="text-gold-400">team.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-pine-100 sm:text-lg">
                Use one service on its own, or hand us the whole lot. Either way,
                you deal with one team that knows your setup.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={PHONE_TEL}
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-gold-500 py-1.5 pr-6 pl-2 text-base font-semibold tabular-nums text-pine-950 transition-colors hover:bg-gold-400"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-pine-950 text-gold-400 transition-transform duration-200 group-hover:scale-105">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  Call {PHONE_DISPLAY}
                </a>
                <a
                  href="#compare"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-cream-100/12 py-1.5 pr-6 pl-2 text-base font-semibold text-cream-100 ring-1 ring-cream-100/30 backdrop-blur-sm transition-colors hover:bg-cream-100/20"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-cream-100/20 text-cream-100 transition-transform duration-200 group-hover:translate-y-0.5">
                    <ArrowDown className="size-4" aria-hidden="true" />
                  </span>
                  Compare all five
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ShowcaseImage
                src="/images/real-office-it.webp"
                alt="Sunlit small-business workspace powered by Zecsis IT systems"
                tone="pine"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky sub-nav — docks flush from top-0 with colorful service glyphs */}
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
            const theme = SERVICE_THEMES[service.name]
            const Icon = theme.icon
            return (
              <li key={service.anchor} className="shrink-0">
                <a
                  href={`#${service.anchor}`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                    active
                      ? "border-pine-800 bg-pine-800 text-cream-100"
                      : "border-cream-300 bg-cream-50 text-pine-800 hover:border-pine-800/40 hover:bg-cream-200/70",
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      active ? "text-gold-400" : theme.iconClass,
                    )}
                    aria-hidden="true"
                  />
                  {service.name}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Five alternating service product chapters */}
      {SERVICE_DETAILS.map((service, i) => {
        const theme = SERVICE_THEMES[service.name]
        const Icon = theme.icon
        const isFirst = i === 0
        const isAlt = i % 2 === 1

        return (
          <section
            key={service.anchor}
            id={service.anchor}
            aria-label={service.name}
            className={cn(
              "scroll-mt-36 py-14 sm:py-20",
              isAlt
                ? "border-y border-cream-300 bg-cream-50"
                : "bg-cream-100",
            )}
          >
            <div className="mx-auto max-w-7xl px-6">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                {/* Left 6 cols: badge, headline, included checklist, spec boxes, pill CTA */}
                <div className="lg:col-span-6">
                  <BlurFade>
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="font-display text-2xl font-semibold tabular-nums text-gold-600"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                          theme.badgeClass,
                        )}
                      >
                        <Icon className={cn("size-3.5", theme.iconClass)} aria-hidden="true" />
                        {service.name}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance text-pine-900 sm:text-4xl">
                      {service.headline}
                    </h2>
                    <p className="mt-4 max-w-prose text-base leading-relaxed text-pine-700 sm:text-lg">
                      {service.description}
                    </p>

                    <h3 className="mt-7 text-sm font-semibold text-pine-800">
                      What&apos;s included
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className={cn(
                            "flex items-start gap-3 rounded-xl px-4 py-2.5 text-[15px] text-pine-800 ring-1 ring-cream-300/80",
                            isAlt ? "bg-cream-100/80" : "bg-cream-50",
                          )}
                        >
                          <Check
                            className={cn("mt-0.5 size-4 shrink-0", theme.iconClass)}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div
                        className={cn(
                          "rounded-2xl p-5 ring-1 ring-cream-300",
                          isAlt ? "bg-cream-100/70" : "bg-cream-50",
                        )}
                      >
                        <dt className="text-xs font-semibold text-pine-800">
                          Who it&apos;s for
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-pine-700">
                          {service.whoFor}
                        </dd>
                      </div>
                      <div
                        className={cn(
                          "rounded-2xl p-5 ring-1 ring-cream-300",
                          isAlt ? "bg-cream-100/70" : "bg-cream-50",
                        )}
                      >
                        <dt className="text-xs font-semibold text-pine-800">
                          What happens first
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-pine-700">
                          {service.firstStep}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-7">
                      <Link
                        to="/contact"
                        className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold text-cream-100 transition-colors hover:bg-pine-700"
                      >
                        <span className="flex size-7 items-center justify-center rounded-full bg-cream-100 text-pine-900 transition-transform duration-200 group-hover:translate-x-0.5">
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </span>
                        Talk about {service.name}
                      </Link>
                    </div>
                  </BlurFade>
                </div>

                {/* Right 6 cols: Real photograph + ServiceDiagram (+ status panel on AMC) */}
                <div className="space-y-5 lg:col-span-6">
                  <BlurFade delay={0.08} className="space-y-5">
                    <div
                      className={cn(
                        "overflow-hidden rounded-3xl p-3 shadow-sm ring-1 ring-cream-300",
                        isAlt ? "bg-cream-100" : "bg-cream-50",
                      )}
                    >
                      <ShowcaseImage
                        src={theme.image}
                        alt={theme.imageAlt}
                        aspectClass="aspect-[16/10]"
                      />
                      <div className="flex items-center justify-between gap-2 px-3 pt-3 pb-1">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900">
                          <span
                            aria-hidden="true"
                            className={cn("size-2 rounded-full", theme.accentDotClass)}
                          />
                          {service.outcome}
                        </span>
                        <span className="text-xs font-medium text-pine-600">
                          {service.name}
                        </span>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "rounded-2xl p-6 shadow-sm ring-1 ring-cream-300",
                        isAlt ? "bg-cream-100/80" : "bg-cream-50",
                      )}
                    >
                      <ServiceDiagram service={service.name} />
                    </div>

                    {isFirst && <SystemStatusPanel />}
                  </BlurFade>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Quick comparison strip */}
      <section
        id="compare"
        aria-label="Which service fits"
        className="scroll-mt-36 border-t border-gold-500/40 bg-cream-50 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <BlurFade>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-pine-900 sm:text-4xl">
              Not sure where to start?
            </h2>
            <p className="mt-2 max-w-prose text-base text-pine-700">
              Find the problem closest to yours, then call us or jump straight
              to the section.
            </p>
          </BlurFade>

          <ul className="mt-8 divide-y divide-gold-500/35 border-y border-gold-500/35">
            {SERVICE_DETAILS.map((service) => {
              const theme = SERVICE_THEMES[service.name]
              const Icon = theme.icon
              return (
                <li
                  key={service.anchor}
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <Icon className={cn("size-[18px] shrink-0", theme.iconClass)} aria-hidden="true" />
                      <span className="font-display text-lg font-semibold text-pine-900">
                        {service.name}
                      </span>
                    </div>
                    <p className="mt-1 max-w-2xl text-sm text-pine-700">
                      {service.whoFor}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <a
                      href={`#${service.anchor}`}
                      className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-cream-100 px-4 py-2 text-xs font-semibold text-pine-900 ring-1 ring-cream-300 transition-colors hover:bg-pine-800 hover:text-cream-100"
                    >
                      View {service.name}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
