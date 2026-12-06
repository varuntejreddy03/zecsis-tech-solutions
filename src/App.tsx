import { useEffect } from "react"
import { AnimatePresence, motion, MotionConfig } from "motion/react"
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import { Layout } from "./components/Layout"
import { useDocumentMeta } from "./lib/useDocumentMeta"
import { usePrefersReducedMotion } from "./lib/use-prefers-reduced-motion"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Process from "./pages/Process"
import Services from "./pages/Services"

declare global {
  interface Window {
    /** Lenis instance created below, so ScrollToTop can scroll through it. */
    __zecsisLenis?: Lenis
  }
}

const ROUTE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Zecsis Tech Solutions | IT Support, Networking, Web Design & Cybersecurity",
    description:
      "Zecsis Tech Solutions, your trusted IT partner. IT support & AMC, networking, web design and cybersecurity for small businesses. Call +91 98765 43210.",
  },
  "/about": {
    title: "About | Zecsis Tech Solutions",
    description:
      "About Zecsis Tech Solutions: a small IT team offering support, networking, web design and cybersecurity. Your trusted IT partner.",
  },
  "/services": {
    title: "Services | Zecsis Tech Solutions",
    description:
      "Five services, one team: IT support & AMC, networking & servers, web design, cybersecurity and freelancing from Zecsis Tech Solutions.",
  },
  "/process": {
    title: "How we work | Zecsis Tech Solutions",
    description:
      "How we work at Zecsis Tech Solutions: assess, plan, deploy and support. What happens when you call, step by step.",
  },
  "/contact": {
    title: "Contact | Zecsis Tech Solutions",
    description:
      "Contact Zecsis Tech Solutions: call +91 98765 43210, WhatsApp or email contact@zecsis.com. Talk to an engineer, not a sales queue.",
  },
}

const NOT_FOUND_META = {
  title: "Page not found | Zecsis Tech Solutions",
  description:
    "Page not found: Zecsis Tech Solutions. The page you were looking for does not exist.",
}

/** Sets the document title + meta description for the current route. */
function RouteMeta() {
  const { pathname } = useLocation()
  const meta = ROUTE_META[pathname] ?? NOT_FOUND_META
  useDocumentMeta(meta.title, meta.description)
  return null
}

/**
 * W4 (integration) — keeps GSAP ScrollTrigger in sync with Lenis.
 * `ProcessChapters` pins/scrubs on native scroll position, so after
 * every route change refresh ScrollTrigger once now and once more
 * after the 300 ms page transition, when the incoming page has
 * actually mounted — otherwise pin positions are measured against
 * the outgoing page.
 */
function ScrollTriggerRefresh() {
  const { pathname } = useLocation()
  useEffect(() => {
    ScrollTrigger.refresh()
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 350)
    return () => window.clearTimeout(t)
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-36 pb-24 text-center sm:px-6">
      <p className="text-sm font-semibold tracking-widest text-gold-600 uppercase">
        404
      </p>
      <h1 className="font-display mt-4 text-4xl font-semibold text-balance text-pine-900 sm:text-5xl">
        This page isn&rsquo;t here.
      </h1>
      <p className="mx-auto mt-4 max-w-prose text-lg text-pine-700">
        The page you were looking for doesn&rsquo;t exist, or it moved. The
        home page is the best place to start again.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-pine-800 px-6 py-2 text-sm font-semibold text-cream-100 hover:bg-pine-700"
      >
        Back to home
      </Link>
    </section>
  )
}

/**
 * Routes with page transitions: fade + 12px rise over 300ms, keyed on
 * the pathname, `mode="wait"` so the outgoing page leaves before the
 * incoming one enters. Under prefers-reduced-motion the routes render
 * with no animation at all.
 */
function AnimatedRoutes() {
  const location = useLocation()
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return (
      <Routes location={location}>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="process" element={<Process />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="process" element={<Process />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

/**
 * Zecsis Tech Solutions — five-page site (redesign brief §3).
 * Routing: BrowserRouter + vercel.json SPA fallback rewrite, so deep
 * links work on Vercel.
 *
 * Lenis smooth scroll (desktop only, autoRaf loop). All `#` anchor
 * links are intercepted and routed through `lenis.scrollTo()` with a
 * -64px offset for the sticky nav, so in-page anchors (e.g. the
 * Services sub-nav) smooth-scroll. Under prefers-reduced-motion Lenis
 * is never created and anchors jump natively (sections carry
 * `scroll-mt-20` for the sticky nav). The instance is exposed as
 * `window.__zecsisLenis` for ScrollToTop.
 * MotionConfig reducedMotion="user" so every Motion animation
 * respects the user's reduced-motion setting.
 */
function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true })
    window.__zecsisLenis = lenis
    // W4: ScrollTrigger reads native scroll position, so feed it
    // Lenis scroll events; without this, pinned chapters go stale
    // while Lenis is smoothing the scroll.
    gsap.registerPlugin(ScrollTrigger)
    lenis.on("scroll", ScrollTrigger.update)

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
      const offset = window.location.pathname === "/services" ? -156 : -96
      lenis.scrollTo(el as HTMLElement, { offset, duration: 1.2 })
    }
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("click", onClick)
      window.__zecsisLenis = undefined
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteMeta />
        <ScrollTriggerRefresh />
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
