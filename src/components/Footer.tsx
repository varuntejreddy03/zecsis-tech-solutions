import { Link } from "react-router-dom"
import { COMPANY_LEGAL, PHONE_DISPLAY, PHONE_TEL, TAGLINE } from "../lib/site"

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/process", label: "How We Work" },
  { to: "/contact", label: "Contact" },
]

/**
 * Footer — logo + legal name, nav links, and the phone number only.
 * The old footer duplicated the Contact section almost verbatim
 * (email, site URL, address + hours placeholders) — that block is cut.
 * The phone link below is the footer's contact block (`#footer-contact`):
 * CallBar hides itself while this is on screen.
 */
export function Footer() {
  return (
    <footer className="bg-pine-950 text-cream-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Link to="/" className="flex min-h-11 items-center gap-2">
            <img
              src="/logo.png"
              alt=""
              width={36}
              height={34}
              className="h-9 w-auto"
            />
            <span className="font-display text-lg font-semibold">
              {COMPANY_LEGAL}
            </span>
          </Link>
          <p className="mt-3 text-sm text-cream-200">{TAGLINE}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
            Explore
          </h2>
          <ul className="mt-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-flex min-h-11 items-center rounded px-1 text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div id="footer-contact">
          <h2 className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
            Talk to us
          </h2>
          <p className="mt-3 text-sm text-cream-200">
            Call us — a real engineer, not a sales queue.
          </p>
          <a
            href={PHONE_TEL}
            className="mt-1 inline-flex min-h-11 items-center rounded px-1 text-lg font-semibold text-cream-100 hover:underline hover:underline-offset-4"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <div className="border-t border-pine-800">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-cream-200 sm:px-6">
          © 2026 Zecsis Tech Solutions. {TAGLINE}.
        </p>
      </div>
    </footer>
  )
}
