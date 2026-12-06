import { Link } from "react-router-dom"
import {
  COMPANY_LEGAL,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  TAGLINE,
  whatsappUrl,
} from "../lib/site"

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/process", label: "How we work" },
  { to: "/contact", label: "Contact" },
]

/**
 * Footer — logo + legal name, nav links, and direct contact links.
 * `#footer-contact` triggers CallBar to hide on mobile when visible.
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
          <h2 className="text-sm font-semibold text-gold-400">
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
          <h2 className="text-sm font-semibold text-gold-400">
            Talk to us
          </h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-11 items-center rounded px-1 text-lg font-semibold tabular-nums text-cream-100 hover:underline hover:underline-offset-4"
              >
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex min-h-11 items-center rounded px-1 text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
              >
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded px-1 text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
              >
                WhatsApp us
              </a>
            </li>
          </ul>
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
