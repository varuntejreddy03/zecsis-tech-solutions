import { useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion } from "motion/react"
import * as Accordion from "@radix-ui/react-accordion"
import { ArrowRight, Check, ChevronDown } from "lucide-react"
import { Link } from "react-router-dom"
import { SERVICE_THEMES } from "../lib/service-themes"
import { SERVICE_DETAILS } from "../lib/site"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"
import { ServiceDiagram } from "./ServiceDiagram"
import { ShowcaseImage } from "./ShowcaseImage"

/**
 * ServicesShowcase — interactive two-column service explorer on desktop
 * (colorful selector tabs on the left, animated detail + real photo + live
 * vector diagram on the right) and an accessible Radix accordion on mobile.
 */
export function ServicesShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const reduced = usePrefersReducedMotion()
  const active = SERVICE_DETAILS[selectedIndex]
  const activeTheme = SERVICE_THEMES[active.name]

  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      const next = (idx + 1) % SERVICE_DETAILS.length
      setSelectedIndex(next)
      document.getElementById(`service-tab-${next}`)?.focus()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      const prev =
        (idx - 1 + SERVICE_DETAILS.length) % SERVICE_DETAILS.length
      setSelectedIndex(prev)
      document.getElementById(`service-tab-${prev}`)?.focus()
    }
  }

  return (
    <>
      {/* Desktop: interactive 5/7 tab switcher */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-12 lg:items-start">
        <div
          role="tablist"
          aria-label="Zecsis services"
          aria-orientation="vertical"
          className="flex flex-col gap-3 lg:col-span-5"
        >
          {SERVICE_DETAILS.map((service, i) => {
            const isSelected = i === selectedIndex
            const theme = SERVICE_THEMES[service.name]
            const Icon = theme.icon
            return (
              <button
                key={service.anchor}
                id={`service-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`service-panel-${i}`}
                onClick={() => setSelectedIndex(i)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={cn(
                  "flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl px-6 py-4 text-left transition-colors duration-150",
                  isSelected
                    ? "bg-pine-800 text-cream-100 shadow-sm ring-1 ring-pine-900"
                    : "bg-cream-50 text-pine-900 shadow-sm ring-1 ring-cream-300 hover:bg-cream-200/70",
                )}
              >
                <span className="flex items-center gap-3.5">
                  <Icon
                    className={cn(
                      "size-[18px] shrink-0",
                      isSelected ? "text-gold-400" : theme.iconClass,
                    )}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-display text-lg font-semibold">
                      {service.name}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 block text-sm",
                        isSelected ? "text-pine-100" : "text-pine-600",
                      )}
                    >
                      {service.outcome}
                    </span>
                  </span>
                </span>
                <ArrowRight
                  className={cn(
                    "size-4 shrink-0 transition-transform",
                    isSelected ? "translate-x-0.5 text-gold-400" : "text-pine-500",
                  )}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>

        <div
          id={`service-panel-${selectedIndex}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${selectedIndex}`}
          className="overflow-hidden rounded-3xl bg-cream-50 p-8 shadow-sm ring-1 ring-cream-300 lg:col-span-7"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.anchor}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                    activeTheme.badgeClass,
                  )}
                >
                  <activeTheme.icon
                    className={cn("size-3.5", activeTheme.iconClass)}
                    aria-hidden="true"
                  />
                  {active.name}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl leading-[1.1] font-semibold tracking-tight text-pine-900 sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-pine-700">
                {active.description}
              </p>

              <div className="mt-6 grid gap-6 border-t border-gold-500/35 pt-6 sm:grid-cols-12 sm:items-start">
                <div className="sm:col-span-7">
                  <h4 className="text-sm font-semibold text-pine-800">
                    What&apos;s included
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {active.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-pine-700"
                      >
                        <Check
                          className={cn("mt-0.5 size-4 shrink-0", activeTheme.iconClass)}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-pine-800">
                      Who it&apos;s for
                    </p>
                    <p className="mt-1 text-sm text-pine-700">{active.whoFor}</p>
                  </div>
                </div>
                <div className="space-y-4 sm:col-span-5">
                  <ShowcaseImage
                    src={activeTheme.image}
                    alt={activeTheme.imageAlt}
                    aspectClass="aspect-[16/10]"
                  />
                  <div className="rounded-2xl bg-cream-100/80 p-3.5 ring-1 ring-cream-300">
                    <ServiceDiagram service={active.name} />
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  to={`/services#${active.anchor}`}
                  className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold text-cream-100 transition-colors hover:bg-pine-700"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-cream-100 text-pine-900 transition-transform duration-200 group-hover:scale-105">
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  Explore {active.name}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: clean Radix accordion cards */}
      <Accordion.Root
        type="single"
        collapsible
        defaultValue={SERVICE_DETAILS[0].anchor}
        className="space-y-3 lg:hidden"
      >
        {SERVICE_DETAILS.map((service) => {
          const theme = SERVICE_THEMES[service.name]
          const Icon = theme.icon
          return (
            <Accordion.Item
              key={service.anchor}
              value={service.anchor}
              className="overflow-hidden rounded-2xl bg-cream-50 shadow-sm ring-1 ring-cream-300"
            >
              <Accordion.Header>
                <Accordion.Trigger className="flex min-h-14 w-full items-center justify-between gap-3 px-5 py-4 text-left [&[data-state=open]_svg.chevron]:rotate-180">
                  <span className="flex items-center gap-3">
                    <Icon className={cn("size-[18px] shrink-0", theme.iconClass)} aria-hidden="true" />
                    <span>
                      <span className="block font-display text-lg font-semibold text-pine-900">
                        {service.name}
                      </span>
                      <span className="block text-sm text-pine-600">
                        {service.outcome}
                      </span>
                    </span>
                  </span>
                  <ChevronDown
                    className="chevron size-5 shrink-0 text-pine-600 transition-transform"
                    aria-hidden="true"
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="border-t border-gold-500/30 px-5 pt-4 pb-5">
                <ShowcaseImage
                  src={theme.image}
                  alt={theme.imageAlt}
                  aspectClass="aspect-[16/9]"
                  className="mb-4"
                />
                <p className="font-display text-lg font-semibold text-pine-900">
                  {service.headline}
                </p>
                <p className="mt-2 text-sm text-pine-700">{service.description}</p>
                <ul className="mt-4 space-y-2">
                  {service.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-pine-700"
                    >
                      <Check
                        className={cn("mt-0.5 size-4 shrink-0", theme.iconClass)}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Link
                    to={`/services#${service.anchor}`}
                    className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-pine-800 py-1.5 pr-5 pl-2 text-sm font-semibold text-cream-100 transition-colors hover:bg-pine-700"
                  >
                    <span className="flex size-7 items-center justify-center rounded-full bg-cream-100 text-pine-900">
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                    Explore {service.name}
                  </Link>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          )
        })}
      </Accordion.Root>
    </>
  )
}
