# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (latest, static output) + Tailwind CSS + TypeScript. User-specified, not delegated.
Minimal client JS: islands only for mobile menu, FAQ accordion, search dialog.
Pagefind for static site search, built at build time.
Self-hosted fonts via `@fontsource` packages — no Google Fonts network requests.

## Users

Primary: prospective and current patients near Crapaud, Prince Edward Island, Canada, and the
surrounding Queens County communities. Mostly on phones, often deciding in one short session
whether this clinic is accepting patients, close enough, and worth phoning.

Jobs, in frequency order:
1. Find the phone number, address, and today's hours. Call or get directions.
2. Decide whether the clinic is accepting new patients, and what a first visit involves.
3. Check whether a specific service is offered, and roughly what it costs or how billing works.
4. Judge trustworthiness — who the dentist is, what the place looks like, what other patients say.

Secondary: existing patients looking for forms, billing, or a way to rebook.

Site owner is a non-developer. Every piece of text must be editable without touching code.

## Product Purpose

A marketing website for a dental clinic that currently has no website at all — only a Facebook
page. Success is a patient finding the clinic, trusting it within one screen, and making contact
by phone or booking. Not a patient portal, not a CMS-heavy publication.

## Positioning

Small-community family dental clinic. The honest advantages over a corporate or multi-location
practice: you see the same dentist, the clinic knows the area, and getting a human on the phone
is easy. The site should feel like a careful local practice, not a dental chain.

## Operating Context

Rural/small-town Prince Edward Island. Patients arrive from a Facebook link, a Google search, or
word of mouth. Mobile data can be slow, so page weight is a real constraint, not a vanity metric.
Canadian conventions throughout: Canadian English spelling (centre, colour, practise as verb),
PEI address format, CAD currency, provincial dental fee guide and insurance wording.

## Capabilities and Constraints

- Static site, no backend of its own. Build-time only.
- Content lives in Astro content collections (Markdown/JSON) so the owner edits text, not code.
- Integrations are configured in exactly one file, `src/config/integrations.ts`, reading `PUBLIC_*`
  variables from `.env`. Every variable documented in `.env.example`.
- Each integration is its own component in `src/components/integrations/`. With empty settings it
  renders nothing or a sensible fallback. The site must build and work with ALL integrations off.
- Integrations now: Umami (analytics), Uptime Kuma (uptime + public status page).
- Integrations later, designed for from day one: Easy!Appointments (booking), Invoice Ninja
  (invoices/client portal), Listmonk (newsletter).
- Accessibility and performance are build-blocking concerns, not polish.

## Brand Commitments

- Clinic name: Hampton Dental Clinic. Facebook: https://www.facebook.com/HamptonDentalClinic/
- No logo, no wordmark, no brand colours, no photography, no copy supplied. All placeholders.
- Design reference supplied as feel-only: https://nova-dental-dev.webflow.io/ — match quality,
  layout rhythm and generosity. Do NOT copy its text, images, logo, palette or exact design.

## Evidence on Hand

NONE. This is the binding constraint on all content work.

- No photographs of the clinic, staff, or patients.
- No logo or any brand asset.
- No testimonials, reviews, ratings, or patient quotes.
- No verified address, phone number, email, hours, or service list.
- No staff names, credentials, or biographies.
- No pricing, insurance, or payment-plan details.
- `content-notes.md` and `reference/` were named in the brief but are absent from the repo.

Unverified web search suggests the clinic is at 19566 Trans-Canada Hwy, Crapaud, PE, associated
with Dr. Alexis McLean. The owner confirmed PEI, Canada as the location. The street address, the
dentist's name, and all other specifics remain UNVERIFIED and must ship as visible placeholders.

Future sessions must NOT invent any of the above. No fabricated testimonials, no invented staff,
no made-up hours, no plausible-sounding phone numbers. Every unknown is a visible placeholder
token the owner can find and replace.

## Product Principles

1. **Phone number beats everything.** The fastest path to contact is always one tap away. Any
   booking integration is an addition to that path, never a replacement for it.
2. **Owner edits text, never code.** If changing a sentence requires opening a `.astro` file, the
   content model is wrong.
3. **Degrade to useful.** Every integration off, JS off, slow connection — the site still tells a
   patient who the clinic is, where it is, and how to reach it.
4. **Placeholders are loud, not plausible.** An obvious `[CLINIC_PHONE]` is correct. An invented
   number that looks real is a defect.
5. **Weight is a feature.** Rural mobile data. Ship no font, image, or script that is not earning
   its bytes.

## Accessibility & Inclusion

Target WCAG 2.1 AA. Patient-facing health information for a general and partly older rural
population, so: real text over text-in-images, 16px minimum body size, 4.5:1 contrast on body
copy, full keyboard operation, visible focus rings, 44px minimum touch targets, and respect for
`prefers-reduced-motion`.
