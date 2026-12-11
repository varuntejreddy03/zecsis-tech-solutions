import { Link } from "react-router-dom"
import { Heart, Phone } from "lucide-react"
import {
  ADDRESS,
  BUSINESS_HOURS,
  COMPANY_LEGAL,
  EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICE_DETAILS,
  SITE_DISPLAY,
  SITE_URL,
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
 * Footer — architectural two-tier footer on pine-950:
 * top band pairs logo + legal name with a direct phone CTA pill
 * (`#footer-contact`, observed by CallBar), above a multi-column
 * navigation and services index.
 */
export function Footer() {
  return (
    <footer className="bg-pine-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">
        {/* Top band: identity + primary contact pill */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-pine-800 pb-12 md:flex-row md:items-center">
          <div>
            <Link to="/" className="flex min-h-11 items-center gap-3">
              <img
                src="/logo.png"
                alt=""
                width={42}
                height={40}
                className="h-10 w-auto"
              />
              <span className="font-display text-xl font-semibold tracking-tight">
                {COMPANY_LEGAL}
              </span>
            </Link>
            <p className="mt-3 text-base text-gold-400">{TAGLINE}</p>
          </div>

          <div id="footer-contact" className="flex flex-col items-start gap-2 md:items-end">
            <p className="text-sm text-cream-200">
              Talk to a real engineer, not a sales queue.
            </p>
            <a
              href={PHONE_TEL}
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-cream-100 py-1.5 pr-5 pl-2 text-base font-semibold tabular-nums text-pine-950 transition-colors hover:bg-gold-400"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-pine-900 text-cream-100 transition-transform duration-200 group-hover:scale-105">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Middle columns: Pages, Services, Direct channels */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold text-gold-400">
              Explore
            </h2>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-10 items-center text-sm text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="text-sm font-semibold text-gold-400">
              Services
            </h2>
            <ul className="mt-4 space-y-1">
              {SERVICE_DETAILS.map((service) => (
                <li key={service.anchor}>
                  <Link
                    to={`/services#${service.anchor}`}
                    className="inline-flex min-h-10 items-center text-sm text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-gold-400">
              Direct channels
            </h2>
            <ul className="mt-4 space-y-1">
              <li>
                <a
                  href={PHONE_TEL}
                  className="inline-flex min-h-10 items-center text-sm font-semibold tabular-nums text-cream-100 hover:underline hover:underline-offset-4"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex min-h-10 items-center text-sm text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center text-sm text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                >
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={SITE_URL}
                  className="inline-flex min-h-10 items-center text-sm text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                >
                  {SITE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center text-sm text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center text-sm text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-gold-400">
              How we work
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream-200">
              Assess, plan, deploy and support. A clear plan in plain English
              before any work starts.
            </p>
            <Link
              to="/contact"
              className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-cream-100 underline underline-offset-4 hover:text-gold-400"
            >
              Tell us what you need
            </Link>
          </div>
        </div>

        <div className="border-t border-pine-800 pt-6">
          <p className="text-sm text-cream-200">
            © 2026 Zecsis Tech Solutions. {TAGLINE}.
          </p>
          <p className="mt-2 text-sm text-cream-200">
            {ADDRESS} · Open {BUSINESS_HOURS}
          </p>
        </div>

        {/* Builder credit */}
        <div className="mt-8 border-t border-pine-800 pt-6">
          <p className="flex items-center justify-center gap-1.5 text-sm text-cream-200">
            Made with
            <Heart
              className="size-4 fill-red-500 text-red-500"
              aria-hidden="true"
            />
            <span className="sr-only">love</span>
            by
            <a
              href="https://www.staffarc.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-orange-400 hover:underline hover:underline-offset-4"
            >
              <img
                src="https://www.staffarc.in/images/Staffarc-logo.png"
                alt=""
                aria-hidden="true"
                className="h-9 w-auto"
              />
              StaffArc
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
