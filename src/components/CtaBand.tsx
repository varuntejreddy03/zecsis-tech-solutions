import { MessageCircle, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "../lib/site"
import { BorderBeam } from "./ui/border-beam"
import { BlurFade } from "./ui/blur-fade"
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion"

/**
 * CtaBand — the shared closing CTA block, reused on Home, About,
 * Services and Process. "Talk to an engineer, not a sales queue."
 * (Replaces the old single-page Cta.tsx, which W1's routing removes;
 * this version is self-contained so any page can drop it in.)
 */
export function CtaBand() {
  const reduced = usePrefersReducedMotion()

  return (
    <section aria-label="Get in touch" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <BlurFade>
        <div
          className={
            "relative overflow-hidden rounded-2xl bg-pine-800 px-6 py-12 text-center sm:px-12 " +
            (reduced ? "border border-gold-500/50" : "")
          }
        >
          {!reduced && (
            <BorderBeam
              size={120}
              duration={8}
              colorFrom="#c89b3c"
              colorTo="#e3c078"
              borderWidth={2}
            />
          )}
          <h2 className="font-display relative mx-auto max-w-2xl text-3xl font-semibold text-cream-100 sm:text-5xl">
            Talk to an engineer,{" "}
            <span className="text-gold-400 italic">not a sales queue.</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-pine-100">
            Call us or send a message — tell us what you need and we will
            talk it through with you.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={PHONE_TEL}
              className="btn-shimmer inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-base font-semibold text-pine-950 hover:bg-gold-400"
            >
              <Phone className="size-5" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-cream-100 px-6 py-3 text-base font-semibold text-cream-100 hover:bg-pine-700"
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
