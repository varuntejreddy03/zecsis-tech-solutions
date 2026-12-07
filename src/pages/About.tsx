import { useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Building2, Check, Handshake, MessagesSquare, Phone, type LucideIcon } from "lucide-react"
import { CtaBand } from "../components/CtaBand"
import { NetworkCanvas } from "../components/NetworkCanvas"
import { SectionHeading } from "../components/SectionHeading"
import { ShowcaseImage } from "../components/ShowcaseImage"
import { BlurFade } from "../components/ui/blur-fade"
import { PHONE_DISPLAY, PHONE_TEL } from "../lib/site"

const DIFFERENTIATORS: {
  icon: LucideIcon
  iconColor: string
  title: string
  text: string
  expanded: string
}[] = [
  {
    icon: Handshake,
    iconColor: "text-teal-700",
    title: "One point of contact",
    text: "Support, networks, websites and security from one team. So when something goes wrong, there is one number to call and no passing the blame between vendors.",
    expanded:
      "One team means one conversation. You don't have to explain the same problem to three different companies, and nobody can tell you the fault belongs to someone else's part of the system.",
  },
  {
    icon: MessagesSquare,
    iconColor: "text-amber-700",
    title: "Plain English, not jargon",
    text: "We explain what is wrong, what it will take to fix, and what it means for your business, in words you can act on, not a wall of technical terms.",
    expanded:
      "You should be able to make a decision about your own business without a dictionary. If we can't explain it plainly, we haven't understood it well enough yet.",
  },
  {
    icon: Building2,
    iconColor: "text-blue-700",
    title: "Built for small businesses",
    text: "Practical solutions sized to a small-business budget: the protection and reliability you need, without enterprise complexity or enterprise prices.",
    expanded:
      "A small business doesn't need an enterprise system. It needs the right protection and reliability, at a size and a cost that make sense. That's what we build for.",
  },
]

const WHAT_WERE_NOT = [
  {
    title: "Not a call centre",
    text: "You talk to the people doing the work. Not a queue, a ticket number and a different voice every time.",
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

/** From the owner's About document (Dec 2026). */
const CORE_VALUES = [
  "Customer satisfaction",
  "Trust and transparency",
  "Quality service",
  "Innovation and technology",
  "Professional support",
  "Continuous improvement",
]

/** From the owner's About document (Dec 2026). */
const WHY_CHOOSE = [
  "One partner for multiple IT requirements.",
  "Practical and cost-effective solutions.",
  "Professional technical assistance.",
  "Business-focused IT services.",
  "Long-term maintenance and support.",
]

export default function About() {
  useEffect(() => {
    document.title = "About | Zecsis Tech Solutions"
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
      {/* 50/50 split hero on deep pine */}
      <section aria-label="What we believe" className="bg-pine-900">
        <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 sm:pt-36 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="text-sm text-pine-200">
                <Link to="/" className="hover:text-cream-100 hover:underline underline-offset-4">
                  Home
                </Link>
                <span aria-hidden="true" className="mx-2 text-pine-400">/</span>
                <span className="text-cream-100">About</span>
              </nav>
              <h1 className="mt-5 font-display text-[38px] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-cream-100 sm:text-5xl lg:text-[56px]">
                Technology should{" "}
                <span className="text-gold-400">help</span> your business, not
                slow it down.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-pine-100 sm:text-lg">
                One small team looking after your computers, network, website and
                security, explained in plain English.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={PHONE_TEL}
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-gold-500 py-1.5 pr-6 pl-2 text-base font-semibold tabular-nums text-pine-950 transition-colors hover:bg-gold-400"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-pine-950 text-gold-400 transition-transform duration-200 group-hover:scale-105">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  Call {PHONE_DISPLAY}
                </a>
                <Link
                  to="/services"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-cream-100/12 py-1.5 pr-6 pl-2 text-base font-semibold text-cream-100 ring-1 ring-cream-100/30 transition-colors hover:bg-cream-100/20"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-cream-100/20 text-cream-100 transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                  See our services
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative h-64 overflow-hidden rounded-2xl bg-pine-800 shadow-lg ring-1 ring-gold-500/30 sm:h-80">
                <NetworkCanvas
                  variant="about"
                  scrim={false}
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto with studio architectural bridge visual */}
      <section aria-label="Our manifesto" className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <BlurFade>
              <SectionHeading
                number="01"
                title="We look after the technology, you run the business."
                tone="cream"
                compact
              />
            </BlurFade>
          </div>
          <div className="lg:col-span-7">
            <BlurFade>
              <p className="max-w-prose text-lg leading-[1.55] text-pine-800 sm:text-xl">
                Most IT companies sell you products. We look after the
                technology your business runs on: the computers, the
                network, the website and the security around them. So you
                can get on with the work that actually earns money.
              </p>
              <p className="mt-5 max-w-prose text-base text-pine-700">
                That is the whole idea behind Zecsis Tech Solutions: one
                team for the lot, in plain English, sized for a small
                business. No passing the blame between vendors, no jargon
                to hide behind, no enterprise complexity you didn&apos;t
                ask for.
              </p>
              <div className="mt-8">
                <ShowcaseImage
                  src="/images/real-office-it.webp"
                  alt="Sunlit small-business workspace with modern computers and greenery"
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* What we're not */}
      <section aria-label="What we're not" className="border-y border-gold-500/40 bg-cream-50">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
          <BlurFade>
            <SectionHeading
              number="02"
              title="A small team that answers the phone."
              tone="cream"
            />
          </BlurFade>
          <div className="site-grid mt-8 sm:mt-10">
            <ul className="section-main grid gap-6 md:grid-cols-3">
              {WHAT_WERE_NOT.map((item, i) => (
                <li key={item.title} className="border-t border-gold-500/40 pt-5">
                  <BlurFade delay={i * 0.06}>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-[15px] text-pine-700">{item.text}</p>
                  </BlurFade>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 differentiators, expanded */}
      <section aria-label="Why Zecsis" className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <BlurFade>
          <SectionHeading
            number="03"
            title="Three things we do differently."
            tone="cream"
          />
        </BlurFade>
        <ul className="mt-8 space-y-8 sm:mt-10">
          {DIFFERENTIATORS.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-4 border-t border-gold-500/40 pt-7 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <BlurFade delay={i * 0.06}>
                  <h3 className="flex items-center gap-2 text-xl font-semibold">
                    <item.icon className={`size-[18px] shrink-0 ${item.iconColor}`} aria-hidden="true" />
                    {item.title}
                  </h3>
                </BlurFade>
              </div>
              <div className="md:col-span-8">
                <p className="max-w-prose text-base text-pine-800">{item.text}</p>
                <p className="mt-2.5 max-w-prose text-[15px] text-pine-700">{item.expanded}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Mission and vision — from the owner's About document */}
      <section aria-label="Our mission and vision" className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <BlurFade>
          <SectionHeading
            number="04"
            title="Our mission and vision."
            tone="cream"
          />
        </BlurFade>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BlurFade>
              <p className="max-w-prose text-lg leading-[1.55] text-pine-800 sm:text-xl">
                ZECSIS TECH SOLUTIONS is a technology service company
                committed to delivering reliable, innovative and
                cost-effective IT solutions for businesses, organizations
                and individuals.
              </p>
              <p className="mt-5 max-w-prose text-base text-pine-700">
                We focus on providing professional technical support,
                modern networking infrastructure, cybersecurity solutions
                and customized web development.
              </p>
            </BlurFade>
          </div>
          <div className="space-y-8 lg:col-span-5">
            <BlurFade>
              <h3 className="text-xl font-semibold">Our mission</h3>
              <p className="mt-2 text-[15px] text-pine-700">
                To provide dependable, affordable and professional
                technology solutions that improve business productivity,
                security and efficiency.
              </p>
            </BlurFade>
            <BlurFade>
              <h3 className="text-xl font-semibold">Our vision</h3>
              <p className="mt-2 text-[15px] text-pine-700">
                To become a trusted IT solutions provider in Andhra
                Pradesh, recognized for technical excellence, customer
                satisfaction and long-term business partnerships.
              </p>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Core values — from the owner's About document */}
      <section aria-label="Our core values" className="border-y border-gold-500/40 bg-cream-50">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
          <BlurFade>
            <SectionHeading
              number="05"
              title="What we stand by."
              tone="cream"
            />
          </BlurFade>
          <div className="site-grid mt-8 sm:mt-10">
            <ul className="section-main grid gap-6 md:grid-cols-3">
              {CORE_VALUES.map((value, i) => (
                <li key={value} className="border-t border-gold-500/40 pt-5">
                  <BlurFade delay={i * 0.06}>
                    <h3 className="text-xl font-semibold">{value}</h3>
                  </BlurFade>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why choose Zecsis — from the owner's About document */}
      <section aria-label="Why choose Zecsis" className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <BlurFade>
          <SectionHeading
            number="06"
            title="Why choose Zecsis Tech Solutions?"
            tone="cream"
          />
        </BlurFade>
        <ul className="mt-8 space-y-4 sm:mt-10">
          {WHY_CHOOSE.map((point, i) => (
            <li key={point} className="border-t border-gold-500/40 pt-4">
              <BlurFade delay={i * 0.06}>
                <p className="flex items-start gap-3 text-base text-pine-800">
                  <Check className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
                  {point}
                </p>
              </BlurFade>
            </li>
          ))}
        </ul>
        <BlurFade>
          <p className="mt-10 text-center font-display text-xl font-semibold text-pine-900 sm:text-2xl">
            Connecting businesses. Securing technology. Building the future.
          </p>
        </BlurFade>
      </section>

      {/* Founder / team — placeholder, nothing invented */}
      <section aria-label="The team" className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-300 sm:p-8">
          <p className="text-sm font-semibold text-pine-800">
            The team
          </p>
          <p className="mt-2.5 max-w-prose text-base text-pine-700">
            [PLACEHOLDER: needs owner input] Founder and team details to
            be supplied by the owner. No names, photos or biographies have
            been invented here.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
