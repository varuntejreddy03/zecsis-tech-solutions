import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { NavLink, useLocation } from "react-router-dom"
import { Menu, Phone, X } from "lucide-react"
import { COMPANY_NAME, PHONE_DISPLAY, PHONE_TEL } from "../lib/site"

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About", end: false },
  { to: "/services", label: "Services", end: false },
  { to: "/process", label: "How we work", end: false },
  { to: "/contact", label: "Contact", end: false },
] as const

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `rounded px-1 py-2 hover:text-pine-600 hover:underline hover:underline-offset-4 ${
    isActive ? "text-pine-900 underline underline-offset-4 decoration-gold-500 decoration-2" : ""
  }`

/**
 * Nav — sticky site navigation over real routes: logo, Home, About,
 * Services, How We Work, Contact + call button. Active route is
 * underlined in gold (NavLink `isActive`); the Home link matches
 * exactly so it is not active on every page.
 *
 * W3: mobile menu is a Motion panel — height/opacity open-close with
 * staggered links. It closes on link tap and on any route change.
 */
export function Nav() {
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const { pathname } = useLocation()
  const open = openForPath === pathname

  return (
    <header className="sticky top-0 z-40 border-b border-cream-300 bg-cream-100/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6"
      >
        <NavLink
          to="/"
          className="flex min-h-11 items-center gap-2"
          aria-label={`${COMPANY_NAME} home page`}
        >
          <img
            src="/logo.png"
            alt=""
            width={40}
            height={38}
            className="h-10 w-auto"
          />
          <span className="font-display text-lg font-semibold text-pine-900">
            Zecsis
          </span>
        </NavLink>

        <div className="hidden items-center gap-6 text-sm font-medium text-pine-800 md:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={linkClassName}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-pine-800 px-4 py-2 text-sm font-semibold tabular-nums text-cream-100 hover:bg-pine-700 sm:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-pine-800 hover:bg-cream-200 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-cream-300 bg-cream-100 md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <motion.ul
              className="flex flex-col px-4 pt-1"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05 } },
              }}
            >
              {LINKS.map((link) => (
                <motion.li
                  key={link.to}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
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
                      `flex min-h-11 items-center rounded-lg px-2 text-base font-medium text-pine-800 hover:bg-cream-200 ${
                        isActive ? "text-pine-900 underline underline-offset-4 decoration-gold-500 decoration-2" : ""
                      }`
                    }
                    onClick={() => setOpenForPath(null)}
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
            <div className="px-4 pb-4">
              <a
                href={PHONE_TEL}
                className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full bg-pine-800 px-4 py-2 text-sm font-semibold tabular-nums text-cream-100"
              >
                <Phone className="size-4" aria-hidden="true" />
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
