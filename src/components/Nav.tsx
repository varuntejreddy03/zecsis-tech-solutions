import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Menu, Phone, X } from "lucide-react"
import { COMPANY_NAME, PHONE_DISPLAY, PHONE_TEL } from "../lib/site"

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
]

/**
 * Nav — sticky site navigation: logo, Services, Process, FAQ, Contact
 * + call button.
 *
 * W3: mobile menu is a Motion panel — height/opacity open-close with
 * staggered links. Aria attributes and link-close-on-tap are unchanged;
 * anchor smooth-scrolling is handled by Lenis (App.tsx), which the
 * links below use like any other `#` anchor.
 */
export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-cream-300 bg-cream-100/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6"
      >
        <a href="#top" className="flex min-h-11 items-center gap-2" aria-label={`${COMPANY_NAME} — back to top`}>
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
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium text-pine-800 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded px-1 py-2 hover:text-pine-600 hover:underline hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-pine-800 px-4 py-2 text-sm font-semibold text-cream-100 hover:bg-pine-700 sm:inline-flex"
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
            onClick={() => setOpen((v) => !v)}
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
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    show: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.2, ease: "easeOut" },
                    },
                  }}
                >
                  <a
                    href={link.href}
                    className="flex min-h-11 items-center rounded-lg px-2 text-base font-medium text-pine-800 hover:bg-cream-200"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <div className="px-4 pb-4">
              <a
                href={PHONE_TEL}
                className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full bg-pine-800 px-4 py-2 text-sm font-semibold text-cream-100"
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
