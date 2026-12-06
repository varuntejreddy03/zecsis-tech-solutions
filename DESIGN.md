# Zecsis Tech Solutions — design system

## The system

Cream / pine / gold, taken from the business card. It is the site's own
system; do not repaint it in another style.

- **Ground:** cream `#fbf7ee` (`--color-cream-100`). Panels one step up:
  cream-50 `#fdfbf5`.
- **Ink:** pine `#0e3b2e` (`--color-pine-800`), darkest pine-950 for the
  footer. Body text pine-700.
- **Gold:** `#c89b3c` (`--color-gold-500`). Display and decoration only:
  large display text, hairline rules, section numerals, one italic
  accent word per page (hero only). Never body text: gold on cream
  fails contrast.
- **Type:** Allo (display + body, variable optical size + roundness `ROND 20`),
  self-hosted. Headings tighter than body (H1 1.04, H2 1.08, tracking
  -0.025em to -0.035em), body 16px leading 1.5.
- **Cards:** a hairline ring in the shadow stack plus one soft shadow
  (`ring-1 ring-cream-300 shadow-sm`), not a border. Lists prefer
  hairline gold rules over per-item cards.
- **Focus:** pine-800 2px outline, offset 3px (gold on cream is ~2.2:1
  and fails the 3:1 floor for focus indicators).
- **Numbers:** `tabular-nums` on phone numbers and gold numerals.

## Taste rules applied (kshv-taste, through these tokens)

The `kshv-taste` skill's principles are applied through the
cream/pine/gold tokens above. The skill's **house style was NOT
chosen**: no Allo, no graphite ink, no Nucleo icons, no ui-sdk.
Behaviour comes from the project's existing primitives (Radix +
Motion + Tailwind). Nothing from the skill's `assets/` was copied
into this repo; equivalents were written fresh against the existing
libraries.

Decisions worth not re-litigating:

- **Marquee "✦" separator kept deliberately.** It is a dingbat, not
  an emoji, it is the site's own node motif, and it is `aria-hidden`.
  The repeated marquee copies (2–4) are `aria-hidden` for assistive
  tech.
- **Pointer glow kept at 5%** in `NetworkCanvas` (was 10%). The hero
  scrim stays: it is a legibility device, not decoration.
- **Brief-kept, not changed:** BlurFade fade-in-on-scroll, Lenis +
  page transitions + loader + hero reveal, the loader gating the
  hero, three numeral systems on `/process`, the same constellation
  redrawn per page, the marquee itself, placeholders, the 5-page
  structure.
- **One primary action per view.** The second action is a quiet
  underline link, never a second outlined button.
- **Copy:** sentence case everywhere, no em dashes, no muted sentence
  under a title that already says it, each line said once per site.
  "Your Trusted IT Partner" stays Title Case (tagline from the card);
  service names stay as proper nouns.
