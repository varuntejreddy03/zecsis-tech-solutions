/**
 * Shared site facts — verified from the business card (brief §0).
 * Single source of truth so the phone, email, WhatsApp link and service
 * names stay identical across Nav, Hero, CTA, Contact and Footer.
 */
export const PHONE_DISPLAY = "+91 98765 43210"
export const PHONE_TEL = "tel:+919876543210"
export const EMAIL = "contact@zecsis.com"
export const SITE_URL = "https://www.zecsis.com"
export const SITE_DISPLAY = "www.zecsis.com"
export const COMPANY_NAME = "Zecsis Tech Solutions"
export const COMPANY_LEGAL = "ZECSIS TECH SOLUTIONS PLTD"
export const TAGLINE = "Your Trusted IT Partner"

export const SERVICES = [
  "IT Support & AMC",
  "Networking & Servers",
  "Web Design",
  "Cybersecurity",
  "Freelancing",
] as const

export type ServiceName = (typeof SERVICES)[number]

export function whatsappUrl(message?: string): string {
  const text =
    message ?? "Hello Zecsis Tech Solutions, I'd like to enquire about your IT services."
  return `https://wa.me/919876543210?text=${encodeURIComponent(text)}`
}
