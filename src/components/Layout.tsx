import { Outlet } from "react-router-dom"
import { CallBar } from "./CallBar"
import { Footer } from "./Footer"
import { Loader } from "./Loader"
import { Nav } from "./Nav"
import { ScrollToTop } from "./ScrollToTop"

/**
 * Layout — shared shell for all five pages: first-visit Loader,
 * sticky Nav, the page itself (`<Outlet />`), Footer, and the mobile
 * CallBar. The spacer below the bar keeps it from covering the footer
 * on mobile while the bar is visible.
 */
export function Layout() {
  return (
    <>
      <Loader />
      <ScrollToTop />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CallBar />
      <div aria-hidden="true" className="h-12 md:hidden" />
    </>
  )
}
