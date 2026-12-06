import { MessageCircle, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "../lib/site"
import { BlurFade } from "./ui/blur-fade"

/**
 * CtaBand — the shared closing CTA block, reused on Home, About,
 * Services and Process. "Talk to an engineer, not a sales queue."
 * (Replaces the old single-page Cta.tsx, which W1's routing removes;
 * this version is self-contained so any page can drop it in.)
 */
export function CtaBand() {
  return (
    <section aria-label="Get in touch" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <BlurFade>
        <div className="relative overflow-hidden rounded-2xl border border-gold-500/50 bg-pine-800 px-6 py-12 text-center sm:px-12">
          <h2 className="font-display relative mx-auto max-w-2xl text-3xl font-semibold text-balance text-cream-100 sm:text-5xl">
            Talk to an engineer, not a sales queue.
          </h2>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={PHONE_TEL}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-base font-semibold tabular-nums text-pine-950 hover:bg-gold-400"
            >
              <Phone className="size-5" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-cream-100 underline underline-offset-4 hover:text-gold-400"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>
        </div>
      </BlurFade>
    </section>
  )
}

export default CtaBand
