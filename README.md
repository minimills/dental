# Hampton Dental Clinic website

A fast, static marketing website. No database, no server to keep running, and nothing to
break at 2am. The whole site is built into plain files and served as-is.

**If you only read one section, read [Editing the site](#editing-the-site).**

---

## Editing the site

You do not need to install anything or learn any code. Use **Pages CMS** — a free web editor
that saves straight into this repository.

### First-time setup, once

1. Go to **<https://app.pagescms.org>**
2. Click **Sign in with GitHub** and approve it.
3. Choose the **minimills/dental** repository from the list.
4. Pages CMS reads the `.pages.yml` file in this repository and builds the editing forms for
   you. You should see: *Clinic details*, *Services*, *Team*, *Questions*, *Patient reviews*
   and *Other pages*.

That is the setup finished. Bookmark the page.

### Everyday editing

| You want to change | Open this in Pages CMS |
|---|---|
| Phone, address, opening hours, social links | **Clinic details** |
| A treatment you offer | **Services** |
| A dentist or staff member | **Team** |
| A question and answer | **Questions** |
| A patient review | **Patient reviews** |
| Privacy or accessibility text | **Other pages** |
| Any photograph on the site | **Photos** |

Make your change, then click **Save**. The website rebuilds itself and your change is live in
a minute or two.

### The very first thing to do

Open **Clinic details** and replace everything written in `[SQUARE BRACKETS]` with the real
information. Anything still in brackets shows up on the live site as an obvious placeholder, so
you can always see what is left to fill in.

The most important ones:

- **Phone number** — fill in both boxes. The second one is the same number with no spaces or
  brackets, starting with `1`, like `19025551234`. Until this is filled in, every "Book"
  button on the site says "Get in touch" and links to the contact page instead.
- **Address** and **Google Maps link**
- **Opening hours** — use 24-hour times like `08:00` and `16:30`. Leave both boxes empty for a
  day you are closed.

### Adding and changing photos

Every picture on the site is yours to change, from the **Photos** section in Pages CMS. Click a
box, upload a file, click Save. To swap a picture, upload a different one over it. To remove
one, clear the box.

The boxes are:

| Box | Where it appears | Shape |
|---|---|---|
| Clinic logo | Top bar, menu and footer | PNG or SVG, transparent background, 200px tall or more |
| Home page main photo | Fills the whole first screen | Landscape, 1600px wide or more |
| 'A small clinic, on purpose' photo | Home page | Landscape |
| 'Dentistry without the rush' photo | Home page | Portrait |
| Outside of the clinic | About page | Landscape |
| Reception or waiting area | About page | Landscape |
| Sharing picture | When the site is shared on Facebook | Landscape, 1200 × 630 |

Team photos live in each person's own entry under **Team**, and each service can have its own
photo under **Services**.

**About the logo:** leave it empty and the site shows the clinic name beside a simple tooth
mark. That looks deliberate, not unfinished, and loads faster than an image — so only upload a
logo if you actually have a good one.

**You can leave any box empty.** The site then shows a grey panel saying **Photo needed** and
what belongs there, at exactly the same size — so nothing breaks and nothing jumps around when
you add the real photo later.

Upload the largest version you have; the site shrinks and converts each picture automatically
for phones. One exception worth knowing: the **home page main photo** is the single biggest
thing a visitor downloads, so keep that one under about 150KB after compression, or the page
will feel slow on a phone.

We never use stock photos of strangers or AI-generated "staff members" on a real clinic's
website.

---

## What is on the site

| Page | Address |
|---|---|
| Home | `/` |
| Services, plus one page per treatment | `/services/` |
| About the clinic | `/about/` |
| Our team | `/team/` |
| New patients | `/new-patients/` |
| Questions | `/faq/` |
| Contact and directions | `/contact/` |
| Book an appointment | `/book/` |
| Service status *(hidden until monitoring is set up)* | `/status/` |
| Privacy, Accessibility | `/privacy/`, `/accessibility/` |

There is also a search box in the top bar. It works entirely inside the visitor's browser —
nothing is sent anywhere.

---

## Connecting your other tools

All settings live in **one file**, `.env`, and every single one is optional. The site builds
and works perfectly with all of them blank.

1. Copy `.env.example` and name the copy `.env`
2. Fill in only the lines you need
3. Rebuild the site

`.env.example` explains every line in plain words and tells you where to find each value.

| Tool | What it adds | What happens while it is blank |
|---|---|---|
| **Umami** | Visitor statistics | No tracking script at all |
| **Uptime Kuma** | "Is the site up?" status page | The status link is hidden |
| **Easy!Appointments** | Online booking | Book buttons use your phone number instead |
| **Invoice Ninja** | Invoices and client portal | The portal link is hidden |
| **Listmonk** | Newsletter signup | The signup box is hidden |

Visit `/status/` at any time to see which of these are switched on.

### Turning on the contact form

The contact form is deliberately switched off and says so on the page, because a static site
has nowhere to send a message. It is better to show an honest "not switched on yet" than to
silently throw away what a patient writes.

To turn it on you need somewhere to receive submissions — a self-hosted form handler, or your
host's own form feature. Once you have one, the form in `src/pages/contact.astro` needs its
`action` set and the `disabled` attributes removed.

---

## Putting the site online

The site is hosted on **Cloudflare Pages**. It rebuilds itself every time you save a change in
Pages CMS — you never have to "publish" anything separately.

### First-time setup, once

You only do this once, and it takes about five minutes.

1. Go to **<https://dash.cloudflare.com/sign-up>** and create a free account. No card needed.
2. Confirm your email address when Cloudflare sends the link.
3. In the left-hand menu, click **Compute (Workers)**, then the **Pages** tab.
4. Click **Create application**, then **Connect to Git**.
5. Click **Connect GitHub** and approve it. When GitHub asks which repositories Cloudflare may
   see, you can safely pick **Only select repositories** and choose just **minimills/dental**.
6. Back in Cloudflare, choose the **dental** repository and click **Begin setup**.
7. Fill the form in exactly like this:

   | Field | What to enter |
   |---|---|
   | Project name | `hampton-dental` |
   | Production branch | `claude/funny-dirac-2bqfxk` |
   | Framework preset | **Astro** |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

8. Open **Environment variables (advanced)** and add one:

   | Variable name | Value |
   |---|---|
   | `PUBLIC_SITE_URL` | `https://hampton-dental.pages.dev` |

9. Click **Save and Deploy**.

Wait two or three minutes. Cloudflare shows a green tick and a web address ending in
`.pages.dev`. **That address is your live website.** Open it and check it.

### From then on

Every time you click Save in Pages CMS, Cloudflare notices and rebuilds the site within a
couple of minutes. Nothing else to do.

### Adding your own domain name later

When you buy a domain such as `hamptondentalclinic.ca`:

1. In Cloudflare, open your **hampton-dental** project, then the **Custom domains** tab.
2. Click **Set up a custom domain**, type the domain, and follow the instructions it gives you.
3. Afterwards, change the `PUBLIC_SITE_URL` variable from step 8 to your new address, so Google
   and Facebook link to the right place.

HTTPS (the padlock in the address bar) is set up automatically and free.

### Adding your tool settings later

When you set up Umami, Uptime Kuma, booking and so on, their settings go in the same place as
step 8: **Settings → Environment variables** in your Cloudflare Pages project. Add the variable
name and value from `.env.example`, then click **Retry deployment** so the site picks it up.

---

## For a developer

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # builds into dist/ and generates the search index
npm run preview  # serve the built site
npm run check    # TypeScript and Astro diagnostics
```

Built with [Astro](https://astro.build) 7, Tailwind CSS 4 and TypeScript. Static output —
`dist/` deploys to any static host.

`public/_headers` and `public/_redirects` are Cloudflare Pages configuration: long-lived cache
headers on fingerprinted assets and fonts, baseline security headers, and bare-path redirects
to the trailing-slash URLs Astro generates. No Content-Security-Policy is set, because the
correct one depends on which self-hosted tools are switched on; add it to `public/_headers`
once those hosts are known.

`.nvmrc` pins Node 22 for the build image.

**Before changing anything, read [`CLAUDE.md`](./CLAUDE.md).** It records the rules this
project is built on, [`DESIGN.md`](./DESIGN.md) holds the visual system, and
[`PRODUCT.md`](./PRODUCT.md) holds the product decisions and — importantly — the list of
clinic facts that are *not yet verified* and must never be invented.

Current weight per page: **~2.4 KB of JavaScript** (≈1.3 KB inlined per page plus a ≈1.1 KB
shared bundle) and 46 KB for the one font, all gzipped.
