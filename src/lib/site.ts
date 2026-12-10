/**
 * Shared site facts — verified from the business card (brief §0).
 * Single source of truth so the phone, email, WhatsApp link and service
 * names stay identical across Nav, Hero, CTA, Contact and Footer.
 */
export const PHONE_DISPLAY = "+91 89775 69555"
export const PHONE_TEL = "tel:+918977569555"
export const EMAIL = "contact@zecsis.com"
export const SITE_URL = "https://www.zecsis.com"
export const SITE_DISPLAY = "www.zecsis.com"
export const FACEBOOK_URL = "https://www.facebook.com/zecsistechsolutions"
export const INSTAGRAM_URL = "https://www.instagram.com/zecsis.tech"
export const COMPANY_NAME = "Zecsis Tech Solutions"
export const COMPANY_LEGAL = "ZECSIS TECH SOLUTIONS PRIVATE LIMITED"
export const TAGLINE = "Your Trusted IT Partner"
export const ADDRESS = "Near Kothapet Shivalayam Temple, Guntur - 522001"
export const BUSINESS_HOURS = "9:00 AM – 7:00 PM"
export const CONTACT_FORM_ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ?? ""

export const SERVICES = [
  "IT Support & AMC",
  "Networking & Servers",
  "Web Design & Development",
  "Cybersecurity",
  "Freelancing & IT Consulting",
] as const

export type ServiceName = (typeof SERVICES)[number]

export function whatsappUrl(message?: string): string {
  const text =
    message ?? "Hello Zecsis Tech Solutions, I'd like to enquire about your IT services."
  return `https://wa.me/918977569555?text=${encodeURIComponent(text)}`
}

/**
 * W2 (redesign) — expanded service detail data for the Services page.
 * Service names and "included" lists are owner-supplied, from the owner's
 * service document (Dec 2026). Headlines, descriptions, "who it's for"
 * and "what happens first" are drafted copy in the same plain-English
 * voice. No prices, timelines, guarantees, clients or stats are claimed
 * — none were supplied.
 */
export type ServiceDetail = {
  anchor: string
  name: ServiceName
  headline: string
  description: string
  included: string[]
  whoFor: string
  firstStep: string
  outcome: string
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    anchor: "it-support-amc",
    name: "IT Support & AMC",
    headline: "Your systems, looked after before they break.",
    description:
      "Ongoing support and annual maintenance contracts that keep your office running day to day: the computers, the network and the small problems, dealt with before they become the big ones.",
    included: [
      "Desktop and laptop service",
      "Windows installation and troubleshooting",
      "Printer and server support",
      "Annual Maintenance Contracts (AMC)",
    ],
    whoFor:
      "Small offices that depend on their computers every day but don't have, and don't want, a full-time IT person on staff.",
    firstStep:
      "Call us and tell us what keeps going wrong. We'll look at what you have now and agree what an AMC would cover for your office, before any work starts.",
    outcome: "Fewer breakdowns, one number to call",
  },
  {
    anchor: "networking-servers",
    name: "Networking & Servers",
    headline: "Fast, secure networks that just stay up.",
    description:
      "Office networks and servers designed, installed and maintained properly. So Wi-Fi works in every room, files are where they should be, and nobody's day is lost to a dead connection.",
    included: [
      "LAN and Wi-Fi installation",
      "Router and switch configuration",
      "Windows Server and Active Directory",
      "Firewall and VPN configuration",
    ],
    whoFor:
      "Offices setting up a new space, outgrowing a home-style router setup, or tired of Wi-Fi dead spots and a server nobody quite trusts.",
    firstStep:
      "We visit (or talk through) your space, look at how your team actually works, and plan the network around that. Then we set it up with as little disruption as possible.",
    outcome: "Wi-Fi and files that just work",
  },
  {
    anchor: "web-design",
    name: "Web Design & Development",
    headline: "Websites that look premium and bring in enquiries.",
    description:
      "Modern business websites that load fast, look the part, and turn visitors into calls. Built for the phone in your customer's hand first, then the desktop.",
    included: [
      "Business websites",
      "E-commerce websites",
      "Domain and hosting",
      "Website maintenance",
    ],
    whoFor:
      "Businesses with no website yet, or one that looks dated and brings in nothing, and who want the website handled for them, not another project to manage.",
    firstStep:
      "Tell us what your business does and who your customers are. We'll show you a clear plan for the site: pages, content and launch, before any building starts.",
    outcome: "A website that brings in enquiries",
  },
  {
    anchor: "cybersecurity",
    name: "Cybersecurity",
    headline: "Practical protection for a small business budget.",
    description:
      "Sensible security basics that protect your business without enterprise complexity: the protections that actually matter for a small team, set up properly and kept up to date.",
    included: [
      "Security assessments",
      "Endpoint protection",
      "Firewall security",
      "Backup and recovery",
    ],
    whoFor:
      "Small businesses that hold customer details, invoices or important files and want to know they're protected, without buying enterprise tools they don't need.",
    firstStep:
      "We look at what you have now: your computers, your backups, how your team works, and tell you plainly where the gaps are and what to fix first.",
    outcome: "Protection sized to your budget",
  },
  {
    anchor: "freelancing",
    name: "Freelancing & IT Consulting",
    headline: "Senior hands on your project, without the agency price.",
    description:
      "Flexible, project-based help from the person actually doing the work: design, development and automation, agreed directly with you.",
    included: [
      "Remote IT support",
      "Software and IT consulting",
      "Website projects",
      "Technical outsourcing",
    ],
    whoFor:
      "Anyone with a defined project: a website, a tool, an automation, who wants it done well by one experienced person, not handed down a chain of account managers.",
    firstStep:
      "Tell us what you need built or fixed. We'll talk it through, agree the scope with you directly, and tell you plainly what it involves before starting.",
    outcome: "One experienced person, direct",
  },
]

export type FaqItem = { q: string; a: string }

export const FAQ_ALL: FaqItem[] = [
  {
    q: "What services does Zecsis offer?",
    a: "Five services: IT Support & AMC, Networking & Servers, Web Design & Development, Cybersecurity, and Freelancing & IT Consulting (design, development and automation work). You can use one service on its own or hand us the whole lot. Either way, you deal with the same team.",
  },
  {
    q: "What is an AMC, and what does it cover?",
    a: "An AMC, an annual maintenance contract, is an ongoing support agreement for your office IT. Instead of calling someone new every time something breaks, you have one team looking after your systems and one number to call. The exact scope is agreed with you up front, based on what your office actually uses.",
  },
  {
    q: "How do we start working together?",
    a: "Call or WhatsApp us and tell us what you need: a problem to fix, a network to set up, a website, or ongoing support. We'll talk it through, look at what you have now if needed, and agree a clear plan before any work starts.",
  },
  {
    q: "Can you build or redesign our business website?",
    a: "Yes. We build modern, mobile-first business websites that load fast and are Google-friendly, and we handle the content and launch for you. So you end up with a website that brings in enquiries, not a project you have to manage.",
  },
  {
    q: "What does cybersecurity for a small business involve?",
    a: "The practical basics: firewall, antivirus and endpoint protection on your computers, data backup and recovery planning so a failure doesn't become a disaster, and staff awareness basics: spotting phishing emails and using strong passwords.",
  },
  {
    q: "How does a freelancing engagement work?",
    a: "It's flexible and project-based: you tell us what you need, design, development or automation work, and we agree the scope with you directly. You communicate with the person doing the work, not through layers of account managers.",
  },
]

export const FAQ_HOME: FaqItem[] = FAQ_ALL.slice(0, 3)

export const FAQ_PROCESS: FaqItem[] = [
  {
    q: "How do we start working together?",
    a: "Call or WhatsApp us and tell us what you need: a problem to fix, a network to set up, a website, or ongoing support. We'll talk it through, look at what you have now if needed, and agree a clear plan before any work starts.",
  },
  {
    q: "Do I need to know exactly what I need before I call?",
    a: "No. Most people call with a problem, not a specification: a computer that keeps failing, Wi-Fi that doesn't reach, a website that brings in nothing. Describing the problem is enough; working out the fix is our job.",
  },
  {
    q: "Will the work disrupt my business?",
    a: "We plan around how your business actually works and set things up with as little disruption as possible. If something needs downtime, we'll agree when with you first. Nothing is switched off as a surprise.",
  },
  {
    q: "What happens after the work is done?",
    a: "We stay on call. One number for help, fixes and the small questions that come up later. If you want ongoing cover, that's what the AMC (annual maintenance contract) is for.",
  },
]

export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY_NAME,
  telephone: PHONE_DISPLAY,
  email: EMAIL,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Kothapet Shivalayam Temple",
    addressLocality: "Guntur",
    postalCode: "522001",
    addressCountry: "IN",
  },
}

