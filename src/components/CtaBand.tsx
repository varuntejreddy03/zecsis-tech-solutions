import { MessageCircle, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "../lib/site"
import { BlurFade } from "./ui/blur-fade"

/**
 * CtaBand — architectural full-bleed pine closing CTA band, reused across
 * Home, About, Services and Process. Uses tactile pill buttons for both
 * primary and secondary actions.
 */
export function CtaBand() {
  return (
    <section aria-label="Get in touch" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <BlurFade>
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0a2e24_0%,#0e3b2e_60%,#1a4d3f_100%)] px-6 py-14 text-center ring-1 ring-gold-500/35 sm:px-12 sm:py-16">
          <p className="text-base font-medium text-pine-100">
            Looking for plain-English IT help?
          </p>
          <h2 className="font-display relative mx-auto mt-3 max-w-2xl text-3xl font-semibold text-balance text-cream-100 sm:text-5xl">
            Talk to an engineer,{" "}
            <span className="font-normal text-gold-400">not a sales queue.</span>
          </h2>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={PHONE_TEL}
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gold-500 py-1.5 pr-6 pl-2 text-base font-semibold tabular-nums text-pine-950 transition-colors hover:bg-gold-400"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-pine-950 text-gold-400 transition-transform duration-200 group-hover:scale-105">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-cream-100/12 py-1.5 pr-6 pl-2 text-base font-semibold text-cream-100 ring-1 ring-cream-100/30 transition-colors hover:bg-cream-100/20"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-cream-100/20 text-cream-100 transition-transform duration-200 group-hover:scale-105">
                <MessageCircle className="size-4" aria-hidden="true" />
              </span>
              WhatsApp us
            </a>
          </div>
        </div>
      </BlurFade>
    </section>
  )
}

export default CtaBand
