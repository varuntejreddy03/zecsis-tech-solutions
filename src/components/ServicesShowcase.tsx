import { useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion } from "motion/react"
import * as Accordion from "@radix-ui/react-accordion"
import { ArrowRight, Check, ChevronDown } from "lucide-react"
import { Link } from "react-router-dom"
import { SERVICE_DETAILS } from "../lib/site"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"
import { cn } from "../lib/utils"
import { ServiceDiagram } from "./ServiceDiagram"

/**
 * ServicesShowcase — interactive two-column service explorer on desktop
 * (selector rail on the left, animated detail + live vector diagram pane
 * on the right) and an accessible Radix accordion on mobile. All actions
 * use tactile pill buttons rather than plain text links.
 */
export function ServicesShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const reduced = usePrefersReducedMotion()
  const active = SERVICE_DETAILS[selectedIndex]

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
                <span className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "font-display text-lg font-semibold tabular-nums",
                      isSelected ? "text-gold-400" : "text-gold-600",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold">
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
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-display text-3xl leading-[1.08] font-semibold tracking-tight text-pine-900">
                {active.headline}
              </h3>
              <p className="mt-4 max-w-prose text-lg text-pine-700">
                {active.description}
              </p>

              <div className="mt-8 grid gap-8 border-t border-gold-500/35 pt-6 sm:grid-cols-12 sm:items-center">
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
                          className="mt-0.5 size-4 shrink-0 text-pine-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-pine-800">
                      Who it&apos;s for
                    </p>
                    <p className="mt-1 text-sm text-pine-700">{active.whoFor}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-cream-100/80 p-4 ring-1 ring-cream-300 sm:col-span-5">
                  <ServiceDiagram service={active.name} />
                </div>
              </div>

              <div className="mt-8">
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
        {SERVICE_DETAILS.map((service, i) => (
          <Accordion.Item
            key={service.anchor}
            value={service.anchor}
            className="overflow-hidden rounded-2xl bg-cream-50 shadow-sm ring-1 ring-cream-300"
          >
            <Accordion.Header>
              <Accordion.Trigger className="flex min-h-14 w-full items-center justify-between gap-3 px-5 py-4 text-left [&[data-state=open]_svg]:rotate-180">
                <span className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="font-display text-base font-semibold tabular-nums text-gold-600"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold text-pine-900">
                      {service.name}
                    </span>
                    <span className="block text-sm text-pine-600">
                      {service.outcome}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className="size-5 shrink-0 text-pine-600 transition-transform"
                  aria-hidden="true"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="border-t border-gold-500/30 px-5 pt-4 pb-5">
              <p className="font-display text-lg font-semibold text-pine-900">
                {service.headline}
              </p>
              <p className="mt-2 text-pine-700">{service.description}</p>
              <ul className="mt-4 space-y-2">
                {service.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-pine-700"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-pine-600"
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
        ))}
      </Accordion.Root>
    </>
  )
}
