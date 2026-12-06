import { useEffect } from "react"
import { Handshake, MessagesSquare, Store } from "lucide-react"
import { CtaBand } from "../components/CtaBand"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { BlurFade } from "../components/ui/blur-fade"

/*
 * About `/about` — belief hero (one huge sentence, one gold word),
 * manifesto paragraph (existing About copy, kept), "What we're not"
 * (small team vs. big MSP — no invented claims), the 3
 * differentiators expanded, a clearly-marked founder/team
 * placeholder, CTA.
 * PROPOSED COPY — owner to confirm. No years, clients, team size,
 * service area or other facts are claimed — none were supplied.
 */

const DIFFERENTIATORS = [
  {
    icon: Handshake,
    title: "One point of contact",
    text: "Support, networks, websites and security from one team — so when something goes wrong, there is one number to call and no passing the blame between vendors.",
    expanded:
      "One team means one conversation. You don't have to explain the same problem to three different companies, and nobody can tell you the fault belongs to someone else's part of the system.",
  },
  {
    icon: MessagesSquare,
    title: "Plain English, not jargon",
    text: "We explain what is wrong, what it will take to fix, and what it means for your business — in words you can act on, not a wall of technical terms.",
    expanded:
      "You should be able to make a decision about your own business without a dictionary. If we can't explain it plainly, we haven't understood it well enough yet.",
  },
  {
    icon: Store,
    title: "Built for small businesses",
    text: "Practical solutions sized to a small-business budget: the protection and reliability you need, without enterprise complexity or enterprise prices.",
    expanded:
      "A small business doesn't need an enterprise system — it needs the right protection and reliability, at a size and a cost that make sense. That's what we build for.",
  },
]

const WHAT_WERE_NOT = [
  {
    title: "Not a call centre",
    text: "You talk to the people doing the work — not a queue, a ticket number and a different voice every time.",
  },
  {
    title: "Not a product shelf",
    text: "We start from what your business needs, not from what we'd like to sell you. If you don't need it, we won't suggest it.",
  },
  {
    title: "Not a big MSP",
    text: "A big provider has departments; we have a small team that knows your setup. The trade-off is honest: you get people who answer the phone, not a portal.",
  },
]

export default function About() {
  useEffect(() => {
    document.title = "About — Zecsis Tech Solutions"
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        "content",
        "Zecsis Tech Solutions is a small IT team that answers the phone: one point of contact for support, networks, websites and security.",
      )
    }
  }, [])

  return (
    <>
      {/* Belief hero — shorter network band, one huge sentence */}
      <section aria-label="What we believe" className="relative overflow-hidden bg-pine-800">
        <NetworkCanvas
          variant="about"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-20 sm:pt-28 sm:pb-24">
          <p className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
            About Zecsis
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-[44px] leading-[0.95] font-semibold tracking-[-0.03em] text-cream-100 sm:text-6xl lg:text-7xl">
            Technology should{" "}
            <em className="text-gold-400 italic">help</em> your business — not
            slow it down.
          </h1>
        </div>
      </section>

      {/* Manifesto — existing About copy, kept */}
      <section aria-label="Our manifesto" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurFade>
              <SectionHeading
                number="01"
                eyebrow="Manifesto"
                title="We look after the technology, you run the business."
                tone="cream"
                compact
              />
            </BlurFade>
          </div>
          <div className="lg:col-span-8">
            <BlurFade>
              <p className="max-w-prose text-xl leading-relaxed text-pine-800 sm:text-2xl">
                Most IT companies sell you products. We look after the
                technology your business runs on — the computers, the
                network, the website and the security around them — so you
                can get on with the work that actually earns money.
              </p>
              <p className="mt-6 max-w-prose text-lg text-pine-700">
                That is the whole idea behind Zecsis Tech Solutions: one
                team for the lot, in plain English, sized for a small
                business. No passing the blame between vendors, no jargon
                to hide behind, no enterprise complexity you didn&apos;t
                ask for.
              </p>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* What we're not */}
      <section aria-label="What we're not" className="border-y border-gold-500/40 bg-cream-50">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
          <BlurFade>
            <SectionHeading
              number="02"
              eyebrow="What we're not"
              title="A small team that answers the phone."
              tone="cream"
            />
          </BlurFade>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {WHAT_WERE_NOT.map((item, i) => (
              <li key={item.title} className="border-t border-gold-500/40 pt-6">
                <BlurFade delay={i * 0.06}>
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-pine-700">{item.text}</p>
                </BlurFade>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 differentiators, expanded */}
      <section aria-label="Why Zecsis" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <BlurFade>
          <SectionHeading
            number="03"
            eyebrow="Why Zecsis"
            title="Three things we do differently."
            tone="cream"
          />
        </BlurFade>
        <ul className="mt-10 space-y-10">
          {DIFFERENTIATORS.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-4 border-t border-gold-500/40 pt-8 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <BlurFade delay={i * 0.06}>
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-gold-500/50 bg-cream-100">
                    <item.icon className="size-5 text-pine-800" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
                </BlurFade>
              </div>
              <div className="md:col-span-8">
                <p className="max-w-prose text-lg text-pine-700">{item.text}</p>
                <p className="mt-3 max-w-prose text-pine-700">{item.expanded}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Founder / team — placeholder, nothing invented */}
      <section aria-label="The team" className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24">
        <div className="rounded-2xl border border-dashed border-gold-500/60 bg-cream-50 p-6 sm:p-8">
          <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
            The team
          </p>
          <p className="mt-3 max-w-prose text-lg text-pine-700">
            [PLACEHOLDER — needs owner input] — founder and team details
            to be supplied by the owner. No names, photos or biographies
            have been invented here.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
