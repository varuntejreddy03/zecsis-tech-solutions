import * as Accordion from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"
import { cn } from "../lib/utils"
import { BlurFade } from "./ui/blur-fade"

/**
 * FAQ — 6 questions on the installed Radix accordion (accessible:
 * real buttons, aria-expanded handled by Radix, keyboard operable).
 *
 * PROPOSED COPY — owner to confirm. Questions are answerable from the
 * known facts only (services, AMC, how to start, website process,
 * cybersecurity basics, freelancing engagement). No response times,
 * prices, service areas or guarantees are invented.
 */
const ITEMS = [
  {
    q: "What services does Zecsis offer?",
    a: "Five services: IT Support & AMC, Networking & Servers, Web Design, Cybersecurity, and Freelancing (design, development and automation work). You can use one service on its own or hand us the whole lot — either way, you deal with the same team.",
  },
  {
    q: "What is an AMC, and what does it cover?",
    a: "An AMC — an annual maintenance contract — is an ongoing support agreement for your office IT. Instead of calling someone new every time something breaks, you have one team looking after your systems and one number to call. The exact scope is agreed with you up front, based on what your office actually uses.",
  },
  {
    q: "How do we start working together?",
    a: "Call or WhatsApp us and tell us what you need — a problem to fix, a network to set up, a website, or ongoing support. We'll talk it through, look at what you have now if needed, and agree a clear plan before any work starts.",
  },
  {
    q: "Can you build or redesign our business website?",
    a: "Yes. We build modern, mobile-first business websites that load fast and are Google-friendly, and we handle the content and launch for you — so you end up with a website that brings in enquiries, not a project you have to manage.",
  },
  {
    q: "What does cybersecurity for a small business involve?",
    a: "The practical basics: firewall, antivirus and endpoint protection on your computers, data backup and recovery planning so a failure doesn't become a disaster, and staff awareness basics — spotting phishing emails and using strong passwords.",
  },
  {
    q: "How does a freelancing engagement work?",
    a: "It's flexible and project-based: you tell us what you need — design, development or automation work — and we agree the scope with you directly. You communicate with the person doing the work, not through layers of account managers.",
  },
]

export function Faq() {
  return (
    <section id="faq" aria-label="Frequently asked questions" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <BlurFade>
        <p className="text-sm font-semibold tracking-widest text-pine-600 uppercase">
          FAQ
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Questions, answered.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-pine-700">
          Anything else? Call or WhatsApp us — a real engineer will answer.
        </p>
      </BlurFade>

      <BlurFade delay={0.1}>
        <Accordion.Root
          type="single"
          collapsible
          className="mt-10 space-y-3"
        >
        {ITEMS.map((item, i) => (
          <Accordion.Item
            key={item.q}
            value={`item-${i}`}
            className="overflow-hidden rounded-xl border border-cream-300 bg-cream-50"
          >
            <Accordion.Header>
              <Accordion.Trigger
                className={cn(
                  "flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left",
                  "text-base font-semibold text-pine-900 hover:bg-cream-100 sm:text-lg",
                  "[&[data-state=open]_svg]:rotate-180",
                )}
              >
                {item.q}
                <ChevronDown
                  className="size-5 shrink-0 text-pine-600 transition-transform"
                  aria-hidden="true"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="px-5 pb-5 text-pine-700">
              {item.a}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
      </BlurFade>
    </section>
  )
}
