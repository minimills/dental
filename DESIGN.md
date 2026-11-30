# Design

Durable visual decisions for the Hampton Dental Clinic site. Product truth lives in PRODUCT.md.
Working rules and conventions live in CLAUDE.md.

## Direction

**"Warm clinic, editorial calm."**

Dental sites default to cold clinical blue on white. We reject that. Our ground is a warm bone
paper, our voice colour is a deep spruce-teal that reads as health and care rather than
disinfectant, and our accent is a low-saturation amber used sparingly as warmth, never as alarm.

From the supplied reference we take **rhythm, not colour**: generous vertical breathing room,
large confident headings with tight line-height, a dual grotesk + serif type system, soft 20px
radii on every card and image, and occasional deliberate asymmetric indents that make the page
feel composed rather than stacked. The reference is near-monochrome; we are not. That is the
intended difference.

Feel target: a careful small-town practice with good taste. Calm, warm, unhurried, legible to a
70-year-old on a phone in a parking lot.

## Colour

Semantic tokens. Never use a raw hex in a component.

| Token | Hex | Use |
|---|---|---|
| `ink` | `#10312B` | Headings, dark section backgrounds, text on amber |
| `ink-muted` | `#5A6B67` | Secondary/body-dim text. 5.42:1 on `bone` — AA verified |
| `primary` | `#1F6F5C` | Buttons, links, active states. 6.02:1 with white — AA verified |
| `primary-hover` | `#17564A` | Button/link hover and press |
| `primary-tint` | `#E7F0EC` | Quiet section bands, selected states, icon plates |
| `accent` | `#F2A65A` | Warmth only: underlines, small shapes, step numbers, image frames |
| `bone` | `#FBF8F3` | Page background |
| `surface` | `#FFFFFF` | Cards, elevated panels |
| `line` | `#E4DED4` | Hairline borders and dividers |

Rules, binding:

- `accent` is **never** a text colour on `bone` or `surface`, and never a button fill for a
  primary action. Text sitting on `accent` is `ink` (6.94:1 — AA verified).
- Body copy is `ink` or `ink-muted` only.
- Dark sections use `ink` as background with white text (14.0:1) — one or two per page maximum.
- No gradients on type. No colour-only state changes; pair colour with weight, icon, or border.
- No red/green-only success or error signalling.

## Typography

Two families, both self-hosted through `@fontsource` npm packages. No Google Fonts request ever.

- **Display / headings — Fraunces.** Variable serif. Warm, a little characterful, reads as
  careful rather than corporate. Weights 400–600.
- **Body / UI — Inter.** Variable. Weights 400–600. `font-feature-settings` with `cv11` and
  `ss01` for a plainer single-storey look alongside Fraunces.

Both ship as a **latin subset with the weight axis only** — two files, 85KB total, served from
`public/fonts/` and preloaded. Fraunces' optical-size axis costs a further 31KB for an effect
few visitors would notice, so it is deliberately dropped; see PRODUCT.md principle 5. The
`@fontsource-variable` packages stay in `package.json` as the upgrade path.

Scale is fluid via `clamp()`. Mobile-first values first, desktop ceiling second.

| Role | Size | Line height | Tracking | Family |
|---|---|---|---|---|
| Display (hero) | `clamp(2.75rem, 7vw, 5rem)` | 0.98 | -0.02em | Fraunces 600 |
| H2 (section) | `clamp(2rem, 4.5vw, 3.25rem)` | 1.04 | -0.015em | Fraunces 600 |
| H3 (card) | `clamp(1.25rem, 2vw, 1.5rem)` | 1.15 | -0.01em | Fraunces 600 |
| Lead | `clamp(1.125rem, 1.6vw, 1.375rem)` | 1.5 | 0 | Inter 400 |
| Body | `1rem` → `1.0625rem` | 1.6 | 0 | Inter 400 |
| Small / meta | `0.875rem` | 1.5 | 0.01em | Inter 500 |

Rules: body never below `1rem`. Measure capped at `68ch` for prose, `46ch` for leads. Headings
balance with `text-wrap: balance`, paragraphs with `text-wrap: pretty`. Numerals in tables and
hours use `font-variant-numeric: tabular-nums`.

## Spacing and layout

Tailwind's default 4px step scale. Named rhythm on top of it:

- **Container:** `max-width: 80rem` (1280px) with `1.25rem` gutters on mobile, `2rem` from `md`.
  Narrower `58rem` container for prose pages.
- **Section padding:** `5rem` block on mobile → `7rem` at `md` → `9rem` at `lg`. Dark CTA bands
  and the hero get one step more. This generosity is the single biggest thing carried over from
  the reference — do not compress it to fit more content above the fold.
- **Stack inside a section:** `3rem` between heading block and content; `1.5rem` between cards on
  mobile, `2rem` from `md`.
- **Radii:** `1rem` (16px) for cards and panels. `1.25rem` (20px) for images and media frames only.
  `0.75rem` for inputs. `9999px` for pills and small controls. Nothing else.
- **Asymmetry:** at `lg` and above, one element per page section may break the grid with a
  deliberate indent (reference does this with ~15rem offsets). Use it in the hero and the about
  section only. Never on mobile.
- **Elevation:** borders over shadows. `1px solid line` is the default separation. At most one
  soft shadow per viewport, on the search dialog.

## Motion

- Durations 150–250ms. Easing `cubic-bezier(0.2, 0, 0.2, 1)`.
- Permitted: hover/focus colour and border transitions, accordion height, mobile menu slide,
  dialog fade-and-rise, a single fade-up on section entry.
- Forbidden: parallax, scroll-jacking, carousel autoplay, counters, looping ambient motion.
- Every animation sits behind `@media (prefers-reduced-motion: reduce)` and degrades to no
  transform and no opacity change.

## Imagery

All images are placeholders until the owner supplies real photography. Placeholders are flat
`primary-tint` panels at the correct aspect ratio with a visible label naming what belongs there
(e.g. "PLACEHOLDER — clinic exterior, 16:9"). Never a stock photo of strangers, never a generic
smiling-model shot, never an AI-generated person presented as staff or a patient.

- Every image goes through Astro's `<Image />` or `<Picture />`. AVIF then WebP, explicit
  `width`/`height`, `loading="lazy"` except the hero which is `eager` with `fetchpriority="high"`.
- Aspect ratios: hero 16:9, service cards 4:3, team portraits 4:5, about 3:2.
- Image frames get `1.25rem` radius and a `1px line` border.
- Icons: inline SVG from one small local set, `1.5px` stroke, `currentColor`. No icon font, no
  icon CDN.

## Components

Buttons: `primary` (filled `primary`, white text, pill), `secondary` (transparent, `1px ink`
border, pill), `quiet` (text plus underline on hover). Minimum target 44×44px. Focus ring is
`2px primary` with `2px` offset, and `ink` when the button sits on a dark band.

Cards: `surface` background, `1px line` border, `1rem` radius, `1.5rem` padding at `2rem` from
`md`. Elevation is declared once — a border OR a shadow, never both. Whole card clickable where it
maps to one destination, with the real link on the heading.

**No eyebrow/kicker labels above headings, anywhere.** The heading carries its own weight. This is
absolute; no section earns one back.

**Cards are not a page structure.** Identical icon+heading+text grids repeated down a page are
banned. Services is an editorial list with hairline dividers and large names. Why-us is an
asymmetric composition, not a row of equal boxes. Never nest a card in a card.

Forms: labels always visible above the field, never placeholder-as-label. Errors are text plus
icon next to the field. Inputs `0.75rem` radius, `1px line` border, `primary` focus border.

## Browser surfaces

The parts we did not draw still carry the design. All themed from the palette, none left at
browser default:

- `::selection` — `primary-tint` background, `ink` text.
- `caret-color: primary` on every input and textarea.
- `scrollbar-color: #C9D6D0 bone` with `scrollbar-width: thin`.
- `:focus-visible` — `2px primary` ring, `2px` offset; `accent` when on an `ink` band.
- Link underlines — `text-underline-offset: 0.2em`, `text-decoration-thickness: 1px`.
- `font-variant-numeric: tabular-nums` on the hours table and every phone number.

## Dark mode

Out of scope for v1. Token names are semantic so it can be added later without touching
components. Do not add a theme toggle.
