import { useEffect, useState } from "react"
import { MessageCircle, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "../lib/site"

/**
 * W1 (routing) — sticky mobile Call + WhatsApp bar (48px targets).
 * Hidden, via IntersectionObserver, whenever the footer's contact
 * block (`#footer-contact`) is on screen, so the bar never doubles up
 * with the footer phone link. Desktop: never rendered.
 */
export function CallBar() {
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const el = document.getElementById("footer-contact")
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-label="Quick contact"
      aria-hidden={footerVisible || undefined}
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-pine-700 bg-pine-800 transition-transform duration-300 md:hidden ${
        footerVisible ? "pointer-events-none translate-y-full" : ""
      }`}
    >
      <a
        href={PHONE_TEL}
        tabIndex={footerVisible ? -1 : undefined}
        className="flex min-h-12 items-center justify-center gap-2 px-4 py-3 text-[15px] font-semibold whitespace-nowrap tabular-nums text-cream-100"
      >
        <Phone className="size-5" aria-hidden="true" />
        Call {PHONE_DISPLAY}
      </a>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        tabIndex={footerVisible ? -1 : undefined}
        className="flex min-h-12 items-center justify-center gap-2 bg-gold-500 px-4 py-3 text-base font-semibold text-pine-950"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  )
}
