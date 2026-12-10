import { useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react"
import { Link, NavLink, useLocation } from "react-router-dom"
import {
  COMPANY_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICE_DETAILS,
} from "../lib/site"
import { cn } from "../lib/utils"

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About", end: false },
  { to: "/services", label: "Services", end: false, hasMenu: true },
  { to: "/process", label: "How we work", end: false },
  { to: "/contact", label: "Contact", end: false },
] as const

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  cn(
    "inline-flex min-h-10 items-center gap-1 rounded-full px-3 py-1.5 text-base font-medium transition-colors hover:text-pine-950",
    isActive
      ? "bg-cream-200/80 text-pine-950 underline decoration-gold-500 decoration-2 underline-offset-4"
      : "text-pine-800",
  )

/**
 * Nav — floating pill navigation bar anchored above hero and cream
 * pages alike. Includes a desktop Services preview panel on hover/focus
 * and a Motion drawer on mobile.
 */
export function Nav() {
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const [servicesOpen, setServicesOpen] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const { pathname } = useLocation()
  const open = openForPath === pathname

  function scheduleClose() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140)
  }

  function cancelClose() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 sm:top-4 sm:px-6">
      <div
        className="pointer-events-auto relative mx-auto max-w-7xl"
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelClose}
      >
        <nav
          aria-label="Primary"
          className="flex h-16 items-center justify-between gap-2 rounded-full bg-cream-50/95 px-4 shadow-md ring-1 ring-pine-900/10 backdrop-blur-md sm:px-5"
        >
          <NavLink
            to="/"
            className="flex min-h-11 items-center gap-2.5 pl-1"
            aria-label={`${COMPANY_NAME} home page`}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-pine-800 ring-1 ring-gold-500/60">
              <img
                src="/logo.png"
                alt=""
                width={40}
                height={38}
                className="h-9 w-auto"
              />
            </span>
            <img
              src="/wordmark.png"
              alt=""
              width={94}
              height={36}
              className="h-9 w-auto"
            />
          </NavLink>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) =>
              "hasMenu" in link && link.hasMenu ? (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => {
                    cancelClose()
                    setServicesOpen(true)
                  }}
                >
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={linkClassName}
                    onClick={() => setServicesOpen(false)}
                    onFocus={() => setServicesOpen(true)}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "size-3.5 text-pine-600 transition-transform duration-200",
                        servicesOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </NavLink>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={linkClassName}
                  onMouseEnter={() => setServicesOpen(false)}
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PHONE_TEL}
              className="group hidden min-h-11 items-center gap-2.5 rounded-full bg-pine-800 py-1.5 pr-4 pl-1.5 text-sm font-semibold tabular-nums text-cream-100 transition-colors hover:bg-pine-700 sm:inline-flex"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-cream-100 text-pine-900 transition-transform duration-200 group-hover:scale-105">
                <Phone className="size-3.5" aria-hidden="true" />
              </span>
              {PHONE_DISPLAY}
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-pine-800 hover:bg-cream-200 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
            >
              {open ? (
                <X className="size-6" aria-hidden="true" />
              ) : (
                <Menu className="size-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Desktop Services preview panel */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onMouseEnter={cancelClose}
              className="mt-2.5 hidden overflow-hidden rounded-2xl bg-cream-50 shadow-lg ring-1 ring-pine-900/12 md:grid md:grid-cols-12"
            >
              <div className="flex flex-col justify-between bg-pine-800 p-6 text-cream-100 md:col-span-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-cream-100">
                    Four services.
                    <br />
                    <span className="text-gold-400">One team.</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-pine-100">
                    Use one service on its own or hand us the whole lot. One
                    number to call, plain English throughout.
                  </p>
                </div>
                <Link
                  to="/services"
                  onClick={() => setServicesOpen(false)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:underline hover:underline-offset-4"
                >
                  All four services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="grid gap-1 p-4 sm:grid-cols-2 md:col-span-8">
                {SERVICE_DETAILS.map((service, i) => (
                  <li key={service.anchor}>
                    <Link
                      to={`/services#${service.anchor}`}
                      onClick={() => setServicesOpen(false)}
                      className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-cream-100"
                    >
                      <span className="mt-0.5 font-display text-sm font-semibold tabular-nums text-gold-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2 text-sm font-semibold text-pine-900 group-hover:text-pine-700">
                          {service.name}
                          <ArrowRight
                            className="size-3.5 shrink-0 text-pine-500 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-0.5 block text-xs text-pine-600">
                          {service.outcome}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className="mt-2 overflow-hidden rounded-2xl bg-cream-50 shadow-lg ring-1 ring-pine-900/12 md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <motion.ul
                className="flex flex-col divide-y divide-cream-300/70 px-4 py-2"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.04 } },
                }}
              >
                {LINKS.map((link) => (
                  <motion.li
                    key={link.to}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.2, ease: "easeOut" },
                      },
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.end}
                      className={({ isActive }) =>
                        cn(
                          "flex min-h-12 items-center justify-between px-2 text-base font-medium text-pine-800 hover:text-pine-950",
                          isActive &&
                            "font-semibold text-pine-950 underline decoration-gold-500 decoration-2 underline-offset-4",
                        )
                      }
                      onClick={() => setOpenForPath(null)}
                    >
                      {link.label}
                      <ArrowRight className="size-4 text-pine-500" aria-hidden="true" />
                    </NavLink>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="border-t border-cream-300 bg-cream-100/70 p-4">
                <a
                  href={PHONE_TEL}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-pine-800 px-4 py-2.5 text-sm font-semibold tabular-nums text-cream-100"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
