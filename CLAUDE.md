# CLAUDE.md — Hampton Dental Clinic website

Decisions recorded 2026-11-30 and confirmed by the owner. Follow them. If a change here is
needed, ask the owner first and update this file in the same commit.

**Visual direction was replaced on 2026-11-30** at the owner's request, using thatch.com as the
reference: cream grounds, near-black ink, one saturated indigo, a single grotesk at weight 500,
a full-viewport hero with a navigation bar that frosts in on scroll, and a deeply rounded panel
riding up over the hero. DESIGN.md holds the whole system. The earlier teal / Fraunces world is
gone — do not reintroduce parts of it.

Companion files: **PRODUCT.md** (product truth, users, evidence) · **DESIGN.md** (palette, type,
spacing, components). Read both before any visual or content work.

## Who you are working for

The owner is **not a developer**. Explain anything they must do themselves as plain numbered
steps, with the exact text to type and where to type it. Never answer with only a diff or a file
path and assume they can take it from there.

## Hard rules

1. **Never invent clinic facts.** No addresses, phone numbers, hours, prices, staff names,
   credentials, testimonials, or review counts. Unknowns are visible placeholder tokens in the
   shape `[CLINIC_PHONE]`, `[CLINIC_ADDRESS]`, `[DENTIST_NAME]`. A plausible-looking fake is a
   defect, not a convenience. See PRODUCT.md § Evidence on Hand.
2. **The site must build and work with every integration turned off.** This is a CI check, not an
   aspiration. No integration may throw, warn, or render a broken box when unconfigured.
3. **Content is data, not markup.** Services, team, FAQs, testimonials, and all site-wide details
   live in content collections or `src/content/site.json`. If editing a sentence means opening a
   `.astro` file, the content model is wrong — fix the model.
   **This covers images too.** Every photograph on the site is a path in `src/content/media.json`
   or in a collection entry's `photo` field, resolved by `src/lib/media.ts`. Never hardcode an
   image import in a component. A new image slot means: add the key to `media.json`, add the
   field to `.pages.yml`, read it with `image()` / `resolve()`. An empty value is a normal
   state — `Figure.astro` renders a labelled placeholder at the same size.
4. **JavaScript is opt-in per island.** Four small scripts exist: **mobile menu panel**,
   **search dialog**, the **navigation frost** in `Header.astro`, and the **section entrance**
   in `Base.astro`. The frost is a scroll listener behind `requestAnimationFrame` driving one
   CSS custom property — keep it that cheap. The FAQ accordion uses native
   `<details>`/`<summary>` and ships no JS at all — do not "upgrade" it to a component.
   Everything else is zero-JS. No client-side framework.
   **Current total: ~2.4 KB gzipped** (≈1.3 KB inlined into each page plus a ≈1.1 KB shared
   bundle). Measure both — Astro inlines small component scripts into the HTML, so reading only
   `dist/_astro/*.js` understates the real figure by about half. Any addition must justify its
   bytes.
5. **No third-party network requests at runtime.** No Google Fonts, no icon CDN, no analytics
   script beyond self-hosted Umami, no embedded map iframe by default — link out to maps instead.
6. **Canadian English.** centre, colour, favourite, practise (verb) / practice (noun). PEI address
   format, CAD, provincial fee guide wording.
7. **Accessibility is build-blocking.** WCAG 2.1 AA. See PRODUCT.md § Accessibility.
8. **No raw hex in components.** Use the semantic Tailwind tokens defined in
   `src/styles/global.css`. See DESIGN.md. In particular `accent` is a fill, never text on a
   light ground — it fails AA at 3.47:1.
9. **Nothing ships hidden.** Never put `opacity: 0` or `display: none` in the markup for an
   animation to undo. The entrance in `Base.astro` adds its hidden state from JavaScript, only
   after confirming an observer exists to remove it, and has a 3-second safety net. A script
   failure must never blank the page.
10. **Keep `.pages.yml` in step with `src/content.config.ts` and `src/content/media.json`.** A
   field added to one and not the others either breaks the build or silently hides itself from
   the owner's editor. There is exactly **one** media config in `.pages.yml`, writing paths as
   `/src/assets/...`; `resolve()` in `lib/media.ts` also accepts bare and relative forms.
11. **The hero image must pass `layout="none"`.** Astro 7's responsive image styles otherwise
   force `height: auto`, leaving the photo short of the full-viewport section and collapsing the
   rounded overlap into a flat edge.
12. **Nothing `position: fixed` may live inside `<header>`.** The header carries a
   `backdrop-filter` for the scroll frost, which makes it the containing block for every fixed
   descendant — a panel nested inside it sizes against the 80px bar, not the viewport. The
   mobile menu panel is therefore rendered from `Base.astro` as a direct child of `<body>`
   (`MobileMenuPanel.astro`), with only the toggle button inside the header. Any future overlay
   goes the same way.

## Sitemap

```
/                        Home
/services/               Services index (cards from collection)
/services/[slug]/        One page per service, generated from the collection
/about/                  Clinic story, facility, community, values
/team/                   Dentist and staff profiles, from collection
/new-patients/           What a first visit involves, forms, insurance, payment
/faq/                    Full FAQ, accordion, grouped by topic
/contact/                Address, hours, phone, directions, contact form
/book/                   Booking. Easy!Appointments later; today falls back to phone + contact
/status/                 Service status. Uptime Kuma later; hidden from nav when unconfigured
/privacy/                Privacy policy  (placeholder body, owner/lawyer to supply)
/accessibility/          Accessibility statement
/404                     Not found, with search and phone number
```

Header nav (max 5 items, mobile-first): Services · About · New Patients · Contact · **Book** (CTA
button). Team and FAQ reached from About and from the home page. Search is an icon, right of nav.

Footer: address block, hours table, phone/email, nav repeat in two columns, Facebook link,
newsletter signup (Listmonk, renders nothing when unconfigured), status link (when configured),
privacy/accessibility, copyright.

## Home page sections, in order

1. **Hero** — full-viewport (`100svh`) photograph with the nav floating clear over it. Large
   heading at weight 500, a three-line paragraph, two pill CTAs, "accepting new patients" pill
   in `accent`. Until a photo exists, a `cream-deep` field holds the exact same composition.
2. **Info bar** — the signature panel: cream, `4rem` top radius, pulled up `3rem` over the hero
   image. Carries phone, address and hours — the most-used thing on the site, not decorative.
3. **Services** — editorial list with hairline dividers, NOT a card grid.
4. **Why us** — asymmetric composition on the `cream-deep` band: one wide panel with a photo,
   two narrow ones beside it. Real advantages from PRODUCT.md § Positioning, not generic claims.
5. **About teaser** — two columns, placeholder 3:2 image, short story, link to `/about/`. This is
   the section allowed the deliberate `lg` indent from DESIGN.md.
6. **Team preview** — 3 portraits from the `team` collection, link to `/team/`.
7. **New-patient steps** — numbered 1-2-3 with `accent` numerals, link to `/new-patients/`.
8. **Testimonials** — from the `testimonials` collection. **Renders nothing while the collection
   is empty**, which it is today. No placeholder quotes.
9. **FAQ** — top 5 from the `faqs` collection, native `<details>` accordion, link to `/faq/`.
10. **CTA band** — `deep` background, white text, book + call, hours summary. Indigo has too
   little contrast there, so the leading button is a white pill and the second a ghost.
11. **Footer**.

Sections alternate `cream` and `cream-deep` down the page, closing on `deep`.

Mobile is the design target. Each section must be judged at 390px before 1440px.

## Folder structure

```
.
├── CLAUDE.md · PRODUCT.md · DESIGN.md · README.md
├── .env.example                  every PUBLIC_ variable, documented, with an example value
├── .pages.yml                    Pages CMS config — the owner's web editing forms
├── astro.config.mjs              static output, sitemap integration
│                                 (Pagefind runs from the `build` npm script, after Astro)
├── public/
│   ├── fonts/                    grotesk-latin-var.woff2 — the ONE font, 46KB
│   ├── _headers · _redirects     Cloudflare Pages caching, security, redirects
│   ├── favicon.svg · site.webmanifest
│   └── robots.txt
└── src/
    ├── config/
    │   └── integrations.ts       THE ONE FILE for integration settings. Reads PUBLIC_ env.
    ├── content.config.ts         collection schemas (zod). Astro 7 path — NOT content/config.ts
    ├── assets/
    │   ├── site/                 hero, about and sharing photos the owner uploads
    │   └── team/                 team photos the owner uploads
    ├── content/
    │   ├── site.json             name, address, phone, hours, socials — all placeholders today
    │   ├── media.json            EVERY page photograph, as paths. Edited in Pages CMS.
    │   ├── services/             one .md per service
    │   ├── team/                 one .md per person
    │   ├── faqs/                 one .md per question
    │   └── testimonials/         EMPTY until the owner supplies real ones
    ├── layouts/
    │   └── Base.astro            html head, fonts, skip link, header, footer, JSON-LD
    ├── components/
    │   ├── Header.astro · Footer.astro
    │   ├── ui/                   Button, Pill, Section, Container, Icon, Figure, Logo,
    │   │                         Placeholder, SectionHead, PageHeader
    │   ├── sections/             Hero, InfoBar, Services, WhyUs, AboutTeaser, TeamPreview,
    │   │                         Steps, Testimonials, FaqSection, CtaBand
    │   ├── islands/              MobileMenu (toggle, in header) · MobileMenuPanel (full-screen,
    │   │                         rendered from Base OUTSIDE the header) · SearchDialog
    │   └── integrations/         Umami, UptimeKuma, BookButton, NewsletterForm, InvoicePortalLink
    ├── pages/                    mirrors the sitemap above
    ├── lib/                      site.ts (clinic data + hours), media.ts (image paths →
    │                             optimised images), schema.ts (JSON-LD), nav.ts, icons.ts
    └── styles/
        └── global.css            THE token file: @theme, @font-face, base, utilities.
                                  Tailwind 4 is CSS-first — there is no tailwind.config.ts.
```

## Integrations contract

All settings in `src/config/integrations.ts`, read from `PUBLIC_*` env vars, documented in
`.env.example`. One component per integration in `src/components/integrations/`.

| Integration | Status | When unconfigured it must |
|---|---|---|
| Umami | now | render no script tag at all |
| Uptime Kuma | now | hide the `/status/` nav and footer link; page says monitoring not set up |
| Easy!Appointments | later | `BookButton` falls back to `tel:[CLINIC_PHONE]`, then `/contact/` |
| Invoice Ninja | later | portal link absent from footer and `/new-patients/` |
| Listmonk | later | newsletter form absent from footer, no empty box, no layout gap |

Rule: every integration component returns `null` or its documented fallback when its config is
empty. Guard on config, never on `import.meta.env` inside a component. No integration is ever a
hard dependency of a layout or page.

## Performance budget

Enforce per page: **zero** blocking third-party requests · total JS under 20KB gzipped
(currently ~2.4KB) · LCP image under 150KB · **one** font family, latin subset, weight axis
only, `font-display: swap`, preloaded (currently 46KB) · Lighthouse mobile performance and
accessibility both 95+.

The hero image is the LCP element on the home page. When a real photograph replaces the
placeholder it must stay under 150KB at 1600px wide — compress before committing.

## Commit and workflow

Development branch: `claude/funny-dirac-2bqfxk`.

Before every commit, both must pass:

```
npm run build
npm run check
```

A failing build or a type error is never committed.

### Known and accepted

- `astro check` reports hints that `z` from `astro:content` is deprecated. Left as-is
  deliberately: importing zod directly risks a second zod instance, which would break the
  `image()` helper in the team schema.
- Astro warns that the `testimonials` collection is empty on every build. That is correct and
  intended — see rule 1.
- Every image slot ships empty, logo included. Verified end to end: a path written the way
  Pages CMS writes it resolves and produces responsive AVIF variants; clearing it restores the
  placeholder. The logo also accepts SVG, which skips the image pipeline (`isVector()` in
  `lib/media.ts`) because vectors cannot be resized by it.
- With no logo uploaded, `Logo.astro` renders the clinic name beside a tooth mark. That is a
  legitimate finished state, not a placeholder — it needs no "logo needed" label.
