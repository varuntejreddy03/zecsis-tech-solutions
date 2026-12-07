import {
  Briefcase,
  LifeBuoy,
  Network,
  Palette,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import type { ServiceName } from "./site"

export type ServiceTheme = {
  icon: LucideIcon
  image: string
  imageAlt: string
  /** Vivid icon colour on light surfaces */
  iconClass: string
  /** Soft tinted badge pill on cream */
  badgeClass: string
  /** Subtle accent dot / check colour */
  accentDotClass: string
}

export const SERVICE_THEMES: Record<ServiceName, ServiceTheme> = {
  "IT Support & AMC": {
    icon: LifeBuoy,
    image: "/images/real-office-it.webp",
    imageAlt:
      "Sunlit small-business office workspace with desktop monitors, laptops, and greenery",
    iconClass: "text-amber-700",
    badgeClass: "bg-amber-50 text-amber-900 ring-1 ring-amber-200",
    accentDotClass: "bg-amber-500",
  },
  "Networking & Servers": {
    icon: Network,
    image: "/images/real-servers.webp",
    imageAlt:
      "Modern office server rack with neatly braided patch cables and status indicators",
    iconClass: "text-teal-700",
    badgeClass: "bg-teal-50 text-teal-900 ring-1 ring-teal-200",
    accentDotClass: "bg-teal-500",
  },
  "Web Design & Development": {
    icon: Palette,
    image: "/images/real-webdesign.webp",
    imageAlt:
      "Web design workstation with desktop display and laptop showing geometric page layouts",
    iconClass: "text-orange-700",
    badgeClass: "bg-orange-50 text-orange-900 ring-1 ring-orange-200",
    accentDotClass: "bg-orange-500",
  },
  Cybersecurity: {
    icon: ShieldCheck,
    image: "/images/real-security.webp",
    imageAlt:
      "Dedicated hardware firewall appliance and stainless security key on a dark stone desk",
    iconClass: "text-blue-700",
    badgeClass: "bg-blue-50 text-blue-900 ring-1 ring-blue-200",
    accentDotClass: "bg-blue-500",
  },
  "Freelancing & IT Consulting": {
    icon: Briefcase,
    image: "/images/real-freelancing.webp",
    imageAlt:
      "Sunlit independent engineer desk with laptop, mechanical keyboard, notebook, and plant",
    iconClass: "text-violet-700",
    badgeClass: "bg-violet-50 text-violet-900 ring-1 ring-violet-200",
    accentDotClass: "bg-violet-500",
  },
}
