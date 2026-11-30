# Design

Durable visual decisions for the Hampton Dental Clinic site. Product truth lives in PRODUCT.md.
Working rules live in CLAUDE.md.

> **Revised 2026-11-30.** This replaces the earlier warm-teal / Fraunces direction entirely, at
> the owner's request, after they supplied thatch.com as the reference. The previous world is
> gone — do not reintroduce parts of it.

## Direction

**"Cream, ink, and one saturated colour."**

A near-monochrome page — two cream tones and a near-black — carrying large quiet type, with a
single saturated accent doing all the work of drawing attention. Generosity comes from scale and
air, not from decoration.

The reference's structural signatures, all adopted:

- A **full-viewport hero photograph** with the navigation floating clear over it.
- A navigation bar that **frosts into place as you scroll** rather than switching state abruptly.
- The section below the hero **riding up over the image** on a deeply rounded top edge.
- **Large headings at weight 500** with line-height at or near 1 and slight negative tracking.
  Nothing on this site is bold.
- **Pills everywhere** for buttons and navigation items; 24px radius on cards.
- Alternating cream grounds that give the page a slow, even cadence.

What is ours and not theirs: every colour value, the typeface, all copy, all imagery, the
information architecture, and all of the code. The reference supplied a visual language, not
assets.

Feel target: a careful practice with good taste. Calm, warm, unhurried, legible to a 70-year-old
on a phone in a parking lot.

## Colour

Semantic tokens. Never use a raw hex in a component.

| Token | Hex | Use |
|---|---|---|
| `cream` | `#FCFBF8` | Default page ground |
| `cream-deep` | `#F5F1EA` | The alternating band, and the hero field |
| `surface` | `#FFFFFF` | Cards and elevated panels |
| `ink` | `#11181C` | All headings and body text. 17.1:1 on cream — AA verified |
| `ink-muted` | `#55595D` | Secondary text. 6.81:1 on cream — AA verified |
| `line` | `#E6E1D8` | Hairline borders and dividers |
| `primary` | `#4A3DC2` | Buttons, links, active states. 7.67:1 with white — AA verified |
| `primary-hover` | `#3D31A6` | Hover and press |
| `primary-tint` | `#ECEBFA` | Icon plates, selected states |
| `accent` | `#E2614B` | Warmth. A **fill only** |
| `accent-tint` | `#FBEAE6` | Quiet warm panels |
| `deep` | `#141A2E` | The closing call-to-action band |

Rules, binding:

- `accent` is **never** a text colour on cream or white — it measures 3.47:1 and fails AA. Text
  sitting **on** `accent` is `ink` (5.09:1 — AA verified). It fills the "accepting new patients"
  pill, the step numerals, and the logo mark. Nothing else.
- `primary` is the only button fill on light grounds. On `deep`, indigo has too little contrast,
  so the leading action becomes a white pill and the secondary a white-outlined ghost.
- Body copy is `ink` or `ink-muted` only.
- One `deep` band per page, at the end.
- No gradients except the hero legibility scrim, which is functional: the heading has to hold up
  over whatever photograph is supplied. No glass, no decorative blur. The navigation's blur is
  the one exception and it is doing a real job.

## Typography

**One family**, self-hosted, latin subset, weight axis only. 46KB, preloaded. No Google Fonts.

**Schibsted Grotesk** — a neo-grotesk that keeps its character at display sizes, which is what
this layout asks of it. It replaces the previous Fraunces/Inter pair; the single-family system is
the reference's own approach and it halves the font payload.

| Role | Size | Line height | Tracking | Weight |
|---|---|---|---|---|
| Hero | `clamp(2.75rem, 6.2vw, 4.25rem)` | 1.0 | -0.01em | 500 |
| H2 | `clamp(2rem, 4vw, 3rem)` | 1.1 | -0.01em | 500 |
| H3 | `clamp(1.25rem, 1.8vw, 1.5625rem)` | 1.1 | -0.02em | 500 |
| Lead | `clamp(1.0625rem, 1.3vw, 1.1875rem)` | 1.55 | 0 | 400 |
| Body | `1rem` → `1.0625rem` | 1.6 | 0 | 400 |
| Small / meta | `0.875rem` | 1.5 | 0 | 500 |

Rules: **headings never exceed weight 500** — emphasis comes from size and air. Body never below
`1rem`. Measure capped at `68ch` for prose, `44ch` for leads. Headings balance with
`text-wrap: balance`, paragraphs with `text-wrap: pretty`, and both break with
`overflow-wrap: anywhere` so a long name or placeholder token cannot push a phone sideways.
Numerals in hours and phone numbers use `font-variant-numeric: tabular-nums`.

## Spacing and layout

Tailwind's default 4px step scale. Named rhythm on top of it:

- **Container:** `max-width: 80rem` with `1.25rem` gutters on mobile, `2rem` from `md`. Narrower
  `58rem` container for prose pages.
- **Section padding:** deliberately asymmetric — `4rem` top, `5rem` bottom on mobile, opening to
  `5rem` / `7.5rem` from `md`. The heavier foot is what gives the page its cadence; do not
  even it out.
- **Hero:** `min-height: 100svh`, full-bleed, content bottom-aligned on mobile and centred from
  `lg`.
- **Radii:** `1.5rem` (24px) cards and panels. `0.75rem` inputs. `9999px` pills and all buttons.
  `4rem` top-only on the overlap panel — the signature. Nothing else.
- **The overlap:** `panel-overlap` in `global.css` pulls a section up `3rem` over the one above
  with deeply rounded top corners. Used once per page, directly under the hero.
- **Elevation:** borders over shadows, declared once — a border **or** a shadow, never both. The
  search dialog is the only shadow on the site.

## Motion

- Durations 200–700ms. Easing `cubic-bezier(0.22, 1, 0.36, 1)` — a long exponential tail.
- **Navigation frost:** `--nav-frost` runs 0 → 1 over the first 120px of scroll, driving
  background, blur and hairline together off one number. This is the page's authored moment.
- **Section entrance:** one fade-and-rise, applied once per section, never stacked variants.
- Permitted besides those: hover and focus colour transitions, a 1px press on buttons, accordion
  height, mobile menu, dialog.
- Forbidden: parallax, scroll-jacking, carousel autoplay, counters, looping ambient motion.
- Everything sits behind `prefers-reduced-motion`, and the entrance has a 3-second safety net.

## Imagery

All images are placeholders until the owner supplies real photography. Placeholders sit at the
exact final size, so the composition is the finished one and nothing shifts when the photo
arrives. Never a stock photo of strangers, never an AI-generated person presented as staff or a
patient.

- Every photo goes through `Figure.astro`, which serves AVIF with explicit dimensions,
  `loading="lazy"` except the hero which is `eager` with `fetchpriority="high"`.
- Aspect ratios: hero full-bleed, service cards 4:3, team portraits 4:5, about 3:2.
- Media frames get `1.5rem` radius and a `1px line` border.
- Icons: inline SVG from one authored local set, `1.5px` stroke, `currentColor`. No icon font,
  no CDN, no emoji.

## Components

**Buttons** — four variants, all pills, 44px minimum target: `primary` (solid indigo),
`secondary` (white with a hairline border; reads on cream and over a photograph), `ghost`
(outlined, for the deep band), `quiet` (text with a hover underline). Focus ring is `2px primary`
with `2px` offset, white on a dark or photographic band.

**Navigation** — items are pills with a tint on hover and on the current page. Fixed, floating
clear over the hero on the home page and frosted from the first scroll everywhere else.

**Cards** — `surface`, `1px line`, `1.5rem` radius, `1.5rem` padding opening to `2rem` from `md`.

**No eyebrow or kicker labels above headings, anywhere.** The heading carries its own weight.
The reference uses them; we do not. This is absolute.

**Cards are not a page structure.** Identical icon-heading-text grids repeated down a page are
banned. Services is an editorial list with hairline dividers. Why-us is an asymmetric
composition. Never nest a card in a card.

## Browser surfaces

Themed from the palette, none left at browser default: `::selection` (primary-tint on ink),
`caret-color`, thin scrollbars in cream, focus rings, `text-underline-offset: 0.2em`, and
tabular numerals in the hours table and every phone number.

## Dark mode

Out of scope. Token names are semantic so it can be added later without touching components. Do
not add a theme toggle.
