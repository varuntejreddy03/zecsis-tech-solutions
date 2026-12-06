import * as Accordion from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"
import { cn } from "../lib/utils"
import { FAQ_ALL, type FaqItem } from "../lib/site"

export type { FaqItem }

/**
 * FAQ — Radix accordion (accessible: real buttons, aria-expanded
 * handled by Radix, keyboard operable). Takes its questions as a prop
 * so Home (teaser), Process and Contact can each show a different set.
 * Defaults to the full 6 questions when no items are passed.
 * One list separated by hairline gold rules — no per-item card, no
 * per-item background; the open answer sits under its question on the
 * same cream ground.
 *
 * Copy is the existing FAQ copy, moved here unchanged — answerable
 * from the known facts only. No response times, prices, service
 * areas or guarantees are invented.
 */
export function Faq({ items = FAQ_ALL }: { items?: FaqItem[] }) {
  return (
    <Accordion.Root type="single" collapsible className="border-t border-gold-500/40">
      {items.map((item, i) => (
        <Accordion.Item
          key={item.q}
          value={`item-${i}`}
          className="border-b border-gold-500/40"
        >
          <Accordion.Header>
            <Accordion.Trigger
              className={cn(
                "flex min-h-11 w-full items-center justify-between gap-4 px-1 py-4 text-left font-sans",
                "text-base font-semibold text-pine-900 hover:text-pine-600 sm:text-lg",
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
          <Accordion.Content className="px-1 pb-5 text-pine-700">
            {item.a}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

export default Faq
