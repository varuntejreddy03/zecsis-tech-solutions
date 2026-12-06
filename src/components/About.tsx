import { Handshake, MessagesSquare, Store } from "lucide-react"
import { BlurFade } from "./ui/blur-fade"

/*
 * PROPOSED COPY — owner to confirm. The manifesto and differentiators
 * below are drafted from the brief (one team, plain-English, small
 * business focus); no facts about the company (years, clients, team
 * size, service area) are claimed, because none were supplied.
 */
const DIFFERENTIATORS = [
  {
    icon: Handshake,
    title: "One point of contact",
    text: "Support, networks, websites and security from one team — so when something goes wrong, there is one number to call and no passing the blame between vendors.",
  },
  {
    icon: MessagesSquare,
    title: "Plain English, not jargon",
    text: "We explain what is wrong, what it will take to fix, and what it means for your business — in words you can act on, not a wall of technical terms.",
  },
  {
    icon: Store,
    title: "Built for small businesses",
    text: "Practical solutions sized to a small-business budget: the protection and reliability you need, without enterprise complexity or enterprise prices.",
  },
]

export function About() {
  return (
    <section id="about" aria-label="About Zecsis" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <BlurFade>
        <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
          Why Zecsis
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Technology should help your business —{" "}
          <em className="text-gold-500 italic">not slow it down.</em>
        </h2>
        {/* PROPOSED COPY — owner to confirm */}
        <p className="mt-6 max-w-2xl text-lg text-pine-700">
          Most IT companies sell you products. We look after the technology
          your business runs on — the computers, the network, the website and
          the security around them — so you can get on with the work that
          actually earns money.
        </p>
      </BlurFade>

      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {DIFFERENTIATORS.map((item, i) => (
          <li
            key={item.title}
            className="rounded-xl border border-cream-300 bg-cream-50 p-6"
          >
            <BlurFade delay={i * 0.06}>
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-gold-500/50 bg-cream-100">
                <item.icon className="size-5 text-pine-800" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-pine-700">{item.text}</p>
            </BlurFade>
          </li>
        ))}
      </ul>
    </section>
  )
}
