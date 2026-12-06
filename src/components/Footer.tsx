import {
  COMPANY_LEGAL,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_DISPLAY,
  SITE_URL,
  TAGLINE,
} from "../lib/site"

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
  { href: "#about", label: "About" },
]

/**
 * Footer — logo, nav links, contact details, copyright, site URL.
 * Address and business hours are NOT invented — they are marked as
 * [PLACEHOLDER — needs owner input] until the owner supplies them.
 */
export function Footer() {
  return (
    <footer className="bg-pine-950 text-cream-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <a href="#top" className="flex min-h-11 items-center gap-2">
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
          </a>
          <p className="mt-3 text-sm text-cream-200">{TAGLINE}</p>
          <p className="mt-4 text-sm text-cream-200">
            {/* [PLACEHOLDER — needs owner input] — office address was not supplied. */}
            Office address: [PLACEHOLDER — needs owner input]
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
            Explore
          </h2>
          <ul className="mt-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded px-1 text-cream-200 hover:text-cream-100 hover:underline hover:underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
            Contact
          </h2>
          <ul className="mt-3 space-y-1 text-cream-200">
            <li>
              <a href={PHONE_TEL} className="inline-flex min-h-11 items-center rounded px-1 hover:text-cream-100 hover:underline hover:underline-offset-4">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center rounded px-1 hover:text-cream-100 hover:underline hover:underline-offset-4">
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={SITE_URL} className="inline-flex min-h-11 items-center rounded px-1 hover:text-cream-100 hover:underline hover:underline-offset-4">
                {SITE_DISPLAY}
              </a>
            </li>
          </ul>
          <p className="mt-3 text-sm text-cream-200">
            {/* [PLACEHOLDER — needs owner input] — business hours were not supplied. */}
            Business hours: [PLACEHOLDER — needs owner input]
          </p>
        </div>
      </div>

      <div className="border-t border-pine-800">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-cream-200 sm:px-6">
          © 2026 Zecsis Tech Solutions. {TAGLINE}.
        </p>
      </div>
    </footer>
  )
}
