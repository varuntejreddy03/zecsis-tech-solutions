import { useEffect } from "react"
import { MotionConfig } from "motion/react"
import Lenis from "lenis"
import { MessageCircle, Phone } from "lucide-react"
import { About } from "./components/About"
import { Contact } from "./components/Contact"
import { Cta } from "./components/Cta"
import { Faq } from "./components/Faq"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { Loader } from "./components/Loader"
import { Marquee } from "./components/Marquee"
import { Nav } from "./components/Nav"
import { Process } from "./components/Process"
import { Services } from "./components/Services"
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "./lib/site"

/**
 * Zecsis Tech Solutions — single-page site.
 * Section order per the research brief: loader → nav → hero → marquee
 * → about → services → process → FAQ → CTA → contact → footer.
 * Section content is W1 placeholder shells; W2 fills each file in place.
 *
 * W3 motion layer:
 * - Lenis smooth scroll (desktop only, autoRaf loop). All `#` anchor
 *   links are intercepted and routed through `lenis.scrollTo()` with a
 *   -64px offset for the sticky nav, so nav links, service links and
 *   the logo all smooth-scroll. Under prefers-reduced-motion Lenis is
 *   never created and anchors jump natively (sections carry
 *   `scroll-mt-20` for the sticky nav).
 * - MotionConfig reducedMotion="user" so every Motion animation
 *   respects the user's reduced-motion setting.
 */
function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true })

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null
      if (!anchor) return
      const href = anchor.getAttribute("href")
      if (!href || href === "#") return
      const el = document.querySelector(href)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -64, duration: 1.2 })
    }
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("click", onClick)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
      {/*
       * Sticky bottom call bar — mobile only (W2). Tap targets ≥44px.
       * The spacer below it keeps the bar from covering the footer.
       */}
      <div
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-pine-700 bg-pine-800 md:hidden"
      >
        <a
          href={PHONE_TEL}
          className="flex min-h-12 items-center justify-center gap-2 px-4 py-3 text-base font-semibold text-cream-100"
        >
          <Phone className="size-5" aria-hidden="true" />
          Call {PHONE_DISPLAY}
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 bg-gold-500 px-4 py-3 text-base font-semibold text-pine-950"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
      <div aria-hidden="true" className="h-12 md:hidden" />
    </MotionConfig>
  )
}

export default App
