# CLAUDE.md — Hampton Dental Clinic website

Decisions recorded 2026-11-30 and confirmed by the owner. Follow them. If a change here is
needed, ask the owner first and update this file in the same commit.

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
4. **JavaScript is opt-in per island.** Only two islands exist: **mobile menu** and **search
   dialog**. The FAQ accordion uses native `<details>`/`<summary>` and ships no JS at all — do
   not "upgrade" it to a component. Everything else is zero-JS. No client-side framework.
   Current total: ~1.1 KB gzipped. Any addition must justify its bytes.
5. **No third-party network requests at runtime.** No Google Fonts, no icon CDN, no analytics
   script beyond self-hosted Umami, no embedded map iframe by default — link out to maps instead.
6. **Canadian English.** centre, colour, favourite, practise (verb) / practice (noun). PEI address
   format, CAD, provincial fee guide wording.
7. **Accessibility is build-blocking.** WCAG 2.1 AA. See PRODUCT.md § Accessibility.
8. **No raw hex in components.** Use the semantic Tailwind tokens defined in
   `src/styles/global.css`. See DESIGN.md.
9. **Nothing ships hidden.** Never put `opacity: 0` or `display: none` in the markup for an
   animation to undo. The entrance in `Base.astro` adds its hidden state from JavaScript, only
   after confirming an observer exists to remove it, and has a 3-second safety net. A script
   failure must never blank the page.
10. **Keep `.pages.yml` in step with `src/content.config.ts`.** A field added to one and not
   the other either breaks the build or silently hides itself from the owner's editor.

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

1. **Hero** — Fraunces display heading, one-sentence promise, two CTAs (`Book` primary, `Call
   [CLINIC_PHONE]` secondary), placeholder 16:9 clinic image, "accepting new patients" pill.
2. **Info bar** — sticky-feeling band directly under hero: today's hours, address, phone. The
   single most-used thing on the site; it is not decorative.
3. **Services** — 6 cards from the `services` collection, each with icon, name, one line, link.
4. **Why us** — 3–4 differentiators on a `primary-tint` band. Real advantages from PRODUCT.md
   § Positioning, not generic claims.
5. **About teaser** — two columns, placeholder 3:2 image, short story, link to `/about/`. This is
   the section allowed the deliberate `lg` indent from DESIGN.md.
6. **Team preview** — 3 portraits from the `team` collection, link to `/team/`.
7. **New-patient steps** — numbered 1-2-3 with `accent` numerals, link to `/new-patients/`.
8. **Testimonials** — from the `testimonials` collection. **Renders nothing while the collection
   is empty**, which it is today. No placeholder quotes.
9. **FAQ** — top 5 from the `faqs` collection, accordion island, link to `/faq/`.
10. **CTA band** — `ink` background, white text, book + call, hours summary.
11. **Footer**.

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
│   ├── fonts/                    self-hosted woff2 subsets (Fraunces, Inter)
│   ├── favicon.svg · site.webmanifest
│   └── robots.txt
└── src/
    ├── config/
    │   └── integrations.ts       THE ONE FILE for integration settings. Reads PUBLIC_ env.
    ├── content.config.ts         collection schemas (zod). Astro 7 path — NOT content/config.ts
    ├── assets/team/              team photos the owner uploads
    ├── content/
    │   ├── site.json             name, address, phone, hours, socials — all placeholders today
    │   ├── services/             one .md per service
    │   ├── team/                 one .md per person
    │   ├── faqs/                 one .md per question
    │   └── testimonials/         EMPTY until the owner supplies real ones
    ├── layouts/
    │   └── Base.astro            html head, fonts, skip link, header, footer, JSON-LD
    ├── components/
    │   ├── Header.astro · Footer.astro
    │   ├── ui/                   Button, Pill, Section, Container, Icon, Figure,
    │   │                         Placeholder, SectionHead, PageHeader
    │   ├── sections/             Hero, InfoBar, Services, WhyUs, AboutTeaser, TeamPreview,
    │   │                         Steps, Testimonials, FaqSection, CtaBand
    │   ├── islands/              MobileMenu, SearchDialog  (the ONLY JS in the project)
    │   └── integrations/         Umami, UptimeKuma, BookButton, NewsletterForm, InvoicePortalLink
    ├── pages/                    mirrors the sitemap above
    ├── lib/                      site.ts (clinic data + hours), schema.ts (JSON-LD),
    │                             nav.ts, icons.ts  (pure, no DOM)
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

Enforce per page: **zero** blocking third-party requests · total JS under 20KB gzipped ·
LCP image under 150KB · 2 font families, latin subset, `font-display: swap`, preloaded ·
Lighthouse mobile performance and accessibility both 95+.

## Commit and workflow

Development branch: `claude/funny-dirac-2bqfxk`.

Before every commit, both must pass:

```
npm run build
npm run check
```

A failing build or a type error is never committed.

### Known and accepted

- The Impeccable design detector flags **Fraunces** and **Inter** as overused faces. The owner
  was shown this pairing and chose it. The brief wins; do not swap the fonts without asking.
- `astro check` reports hints that `z` from `astro:content` is deprecated. Left as-is
  deliberately: importing zod directly risks a second zod instance, which would break the
  `image()` helper in the team schema.
- Astro warns that the `testimonials` collection is empty on every build. That is correct and
  intended — see rule 1.
